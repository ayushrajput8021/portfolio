import { v4 as uuidv4 } from 'uuid';
import {
	databases,
	ID,
	ANALYTICS_DATABASE_ID,
	SESSIONS_COLLECTION_ID,
	SECTION_VIEWS_COLLECTION_ID,
	PROJECT_LINK_CLICKS_COLLECTION_ID,
	Session,
	SectionView,
	ProjectLinkClick,
} from './appwrite';

// ---------------------------------------------------------------------------
// localStorage keys
// ---------------------------------------------------------------------------
const SESSION_ID_KEY = 'portfolio_session_id';
const SESSION_DOC_KEY = 'portfolio_session_doc_id';
const SESSION_STARTED_KEY = 'portfolio_session_started';
const SESSION_LAST_ACTIVITY_KEY = 'portfolio_session_last_activity';
const SCROLL_DEPTH_KEY = 'portfolio_scroll_depth';
const BOUNCE_CLEARED_KEY = 'portfolio_session_engaged';

// A visit is considered the same session until the tab has been idle for this
// long. This prevents a fresh session being created on every tab switch while
// still rolling over after a genuine gap.
const SESSION_IDLE_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes
// How long before a session stops counting as a "bounce".
const BOUNCE_THRESHOLD_MS = 10 * 1000; // 10 seconds

const isBrowser = (): boolean => typeof window !== 'undefined';

// ---------------------------------------------------------------------------
// Session management
// ---------------------------------------------------------------------------

/**
 * Returns the current session id, creating a brand-new session only when none
 * exists or the previous one has been idle past the timeout. Crucially, this
 * does NOT create a new session just because the tab was hidden/refocused.
 */
const getSessionId = (): string => {
	if (!isBrowser()) return '';

	const existingId = localStorage.getItem(SESSION_ID_KEY);
	const lastActivityStr = localStorage.getItem(SESSION_LAST_ACTIVITY_KEY);
	const lastActivity = lastActivityStr ? parseInt(lastActivityStr, 10) : 0;
	const isExpired = Date.now() - lastActivity > SESSION_IDLE_TIMEOUT_MS;

	if (existingId && !isExpired) {
		touchSession();
		return existingId;
	}

	// Start a fresh session.
	const newSessionId = uuidv4();
	localStorage.setItem(SESSION_ID_KEY, newSessionId);
	localStorage.setItem(SESSION_STARTED_KEY, new Date().toISOString());
	localStorage.removeItem(SESSION_DOC_KEY);
	localStorage.removeItem(SCROLL_DEPTH_KEY);
	localStorage.removeItem(BOUNCE_CLEARED_KEY);
	touchSession();

	startSession(newSessionId);
	return newSessionId;
};

/** Records the last interaction time so the idle-timeout works correctly. */
const touchSession = (): void => {
	if (!isBrowser()) return;
	localStorage.setItem(SESSION_LAST_ACTIVITY_KEY, Date.now().toString());
};

const startSession = async (sessionId: string): Promise<void> => {
	try {
		const session: Partial<Session> = {
			sessionId,
			startedAt: new Date(),
			scrollDepth: 0,
			isBounce: true, // Assume a bounce until the visitor engages.
			totalTime: 0,
		};

		const doc = await databases.createDocument(
			ANALYTICS_DATABASE_ID,
			SESSIONS_COLLECTION_ID,
			ID.unique(),
			session
		);

		// Cache the document id so later updates skip the lookup query.
		localStorage.setItem(SESSION_DOC_KEY, doc.$id);

		// Safety net: clear the bounce flag after the threshold even if the
		// visitor never scrolls or triggers a section view.
		setTimeout(() => {
			markEngaged();
		}, BOUNCE_THRESHOLD_MS);
	} catch (error) {
		console.error('Error starting session:', error);
	}
};

/** Resolves the cached session document id, falling back to a lookup. */
const getSessionDocId = async (): Promise<string | null> => {
	if (!isBrowser()) return null;

	const cached = localStorage.getItem(SESSION_DOC_KEY);
	if (cached) return cached;

	const sessionId = localStorage.getItem(SESSION_ID_KEY);
	if (!sessionId) return null;

	try {
		const { Query } = await import('appwrite');
		const response = await databases.listDocuments(
			ANALYTICS_DATABASE_ID,
			SESSIONS_COLLECTION_ID,
			[Query.equal('sessionId', sessionId), Query.limit(1)]
		);
		if (response.documents.length > 0) {
			const id = response.documents[0].$id;
			localStorage.setItem(SESSION_DOC_KEY, id);
			return id;
		}
	} catch (error) {
		console.error('Error resolving session document id:', error);
	}
	return null;
};

const updateSession = async (
	updates: Partial<Session>,
	options: { keepalive?: boolean } = {}
): Promise<void> => {
	try {
		const docId = await getSessionDocId();
		if (!docId) return;

		// keepalive isn't supported by the SDK, so for unload-time flushes we
		// fire a direct REST PATCH that the browser will keep alive.
		if (options.keepalive) {
			await keepaliveUpdate(docId, updates);
			return;
		}

		await databases.updateDocument(
			ANALYTICS_DATABASE_ID,
			SESSIONS_COLLECTION_ID,
			docId,
			updates
		);
	} catch (error) {
		console.error('Error updating session:', error);
	}
};

/**
 * Best-effort session update that survives page unload by using fetch with
 * `keepalive`. Uses the visitor's Appwrite session cookie for auth.
 */
const keepaliveUpdate = async (
	docId: string,
	updates: Partial<Session>
): Promise<void> => {
	try {
		const endpoint = 'https://fra.cloud.appwrite.io/v1';
		const projectId = process.env.NEXT_PUBLIC_APPWRITE_PROJECT_ID ?? '';
		const fallback = localStorage.getItem('cookieFallback');

		const headers: Record<string, string> = {
			'Content-Type': 'application/json',
			'X-Appwrite-Project': projectId,
			'X-Appwrite-Response-Format': '1.4.0',
		};
		// Appwrite stores a cookie fallback for cross-domain auth.
		if (fallback) {
			try {
				const parsed = JSON.parse(fallback);
				const sessionKey = Object.keys(parsed)[0];
				if (sessionKey) headers['X-Fallback-Cookies'] = fallback;
				if (parsed[sessionKey])
					headers['X-Appwrite-Session'] = parsed[sessionKey];
			} catch {
				// ignore malformed fallback
			}
		}

		await fetch(
			`${endpoint}/databases/${ANALYTICS_DATABASE_ID}/collections/${SESSIONS_COLLECTION_ID}/documents/${docId}`,
			{
				method: 'PATCH',
				headers,
				credentials: 'include',
				keepalive: true,
				body: JSON.stringify({ data: serializeDates(updates) }),
			}
		);
	} catch (error) {
		console.error('Keepalive session update failed:', error);
	}
};

/** Marks the current session as engaged (not a bounce). Idempotent per session. */
const markEngaged = (): void => {
	if (!isBrowser()) return;
	if (localStorage.getItem(BOUNCE_CLEARED_KEY)) return;
	localStorage.setItem(BOUNCE_CLEARED_KEY, '1');
	updateSession({ isBounce: false });
};

/** Computes wall-clock session length from the stored start time. */
const computeTotalTime = (): number => {
	if (!isBrowser()) return 0;
	const startedStr = localStorage.getItem(SESSION_STARTED_KEY);
	if (!startedStr) return 0;
	const started = new Date(startedStr).getTime();
	return Math.max(0, Math.round((Date.now() - started) / 1000));
};

/**
 * Flushes the latest session state (endedAt, totalTime, scrollDepth). Called on
 * tab hide and page unload. Does NOT clear the session id, so a quick tab
 * switch continues the same session rather than starting a new one.
 */
const flushSession = (options: { keepalive?: boolean } = {}): void => {
	if (!isBrowser()) return;
	const sessionId = localStorage.getItem(SESSION_ID_KEY);
	if (!sessionId) return;

	const depthStr = localStorage.getItem(SCROLL_DEPTH_KEY);
	const scrollDepth = depthStr ? parseInt(depthStr, 10) : 0;

	updateSession(
		{
			endedAt: new Date(),
			totalTime: computeTotalTime(),
			scrollDepth,
		},
		options
	);
};

// ---------------------------------------------------------------------------
// Scroll depth tracking
// ---------------------------------------------------------------------------
const updateScrollDepth = async (depth: number): Promise<void> => {
	try {
		if (!isBrowser()) return;
		const depthStr = localStorage.getItem(SCROLL_DEPTH_KEY);
		const currentDepth = depthStr ? parseInt(depthStr, 10) : 0;

		if (depth > currentDepth) {
			localStorage.setItem(SCROLL_DEPTH_KEY, depth.toString());
			touchSession();
			await updateSession({ scrollDepth: depth });
			// Meaningful scrolling means the visitor engaged.
			if (depth >= 25) markEngaged();
		}
	} catch (error) {
		console.error('Error updating scroll depth:', error);
	}
};

// ---------------------------------------------------------------------------
// Section view tracking
// ---------------------------------------------------------------------------

/**
 * Records the ACTUAL time a visitor spent in a section. (Previously this was
 * capped at a flat 5 seconds, so every engaged section reported exactly 5s.)
 */
const trackSectionViewDuration = async (
	sectionId: string,
	enterTime: Date,
	duration: number // seconds
): Promise<void> => {
	const sessionId = getSessionId();
	// Ignore noise (sub-second glances) and invalid values.
	if (!sessionId || !Number.isFinite(duration) || duration < 1) return;

	const exitTime = new Date(enterTime.getTime() + duration * 1000);

	const sectionViewData: SectionView = {
		sessionId,
		sectionId,
		enterTime,
		exitTime,
		timeSpent: Math.round(duration),
	};

	// Viewing a section is real engagement.
	markEngaged();

	try {
		await databases.createDocument(
			ANALYTICS_DATABASE_ID,
			SECTION_VIEWS_COLLECTION_ID,
			ID.unique(),
			sectionViewData
		);
	} catch (error) {
		console.error('Error sending section view data:', error, sectionViewData);
	}
};

// ---------------------------------------------------------------------------
// Project link click tracking
// ---------------------------------------------------------------------------
const trackProjectLinkClick = async (
	projectId: string,
	linkType: ProjectLinkClick['linkType']
): Promise<void> => {
	const sessionId = getSessionId();
	if (!sessionId) return;

	markEngaged();

	const clickData: ProjectLinkClick = {
		sessionId,
		projectId,
		linkType,
		clickedAt: new Date(),
	};

	try {
		await databases.createDocument(
			ANALYTICS_DATABASE_ID,
			PROJECT_LINK_CLICKS_COLLECTION_ID,
			ID.unique(),
			clickData
		);
	} catch (error) {
		console.error('Error sending project link click data:', error, clickData);
	}
};

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------
const serializeDates = (obj: Record<string, unknown>): Record<string, unknown> => {
	const out: Record<string, unknown> = {};
	for (const [key, value] of Object.entries(obj)) {
		out[key] = value instanceof Date ? value.toISOString() : value;
	}
	return out;
};

export const analyticsService = {
	getSessionId,
	touchSession,
	updateScrollDepth,
	trackSectionViewDuration,
	trackProjectLinkClick,
	flushSession,
	markEngaged,
};
