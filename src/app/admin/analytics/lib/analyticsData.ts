import { Query, type Models } from 'appwrite';
import {
	databases,
	ANALYTICS_DATABASE_ID,
	SESSIONS_COLLECTION_ID,
	SECTION_VIEWS_COLLECTION_ID,
	PROJECT_LINK_CLICKS_COLLECTION_ID,
	SectionId,
} from '@/app/services/appwrite';

// ---------------------------------------------------------------------------
// Raw document shapes (as stored in Appwrite)
// ---------------------------------------------------------------------------
export type SessionDoc = Models.Document & {
	sessionId: string;
	startedAt?: string;
	endedAt?: string;
	totalTime?: number;
	scrollDepth?: number;
	isBounce?: boolean;
};

export type SectionViewDoc = Models.Document & {
	sessionId: string;
	sectionId: string;
	enterTime?: string;
	exitTime?: string;
	timeSpent?: number;
};

export type ProjectClickDoc = Models.Document & {
	sessionId: string;
	projectId: string;
	linkType: 'visit' | 'github' | 'star' | 'fork';
	clickedAt?: string;
};

export type DateRange = '7d' | '30d' | '90d' | 'all';

export const SECTION_LABELS: Record<string, string> = {
	[SectionId.HERO]: 'Hero',
	[SectionId.ABOUT]: 'About',
	[SectionId.EXPERIENCE]: 'Experience',
	[SectionId.PROJECTS]: 'Projects',
	[SectionId.SKILLS]: 'Skills',
	[SectionId.FUN_FACTS]: 'Fun Facts',
	[SectionId.LINKS]: 'Links',
	[SectionId.CONTACT]: 'Contact',
};

const SECTION_ORDER = Object.values(SectionId) as string[];

const PAGE_SIZE = 100;
const MAX_PAGES = 50; // safety cap → 5000 docs / collection

const rangeToDate = (range: DateRange): Date | null => {
	if (range === 'all') return null;
	const days = range === '7d' ? 7 : range === '30d' ? 30 : 90;
	const d = new Date();
	d.setDate(d.getDate() - days);
	return d;
};

/** Paginates a collection, optionally filtering by $createdAt >= since. */
async function fetchAll<T extends Models.Document>(
	collectionId: string,
	since: Date | null
): Promise<T[]> {
	const docs: T[] = [];
	for (let page = 0; page < MAX_PAGES; page++) {
		const queries = [
			Query.limit(PAGE_SIZE),
			Query.offset(page * PAGE_SIZE),
			Query.orderDesc('$createdAt'),
		];
		if (since) queries.push(Query.greaterThanEqual('$createdAt', since.toISOString()));

		const res = await databases.listDocuments(
			ANALYTICS_DATABASE_ID,
			collectionId,
			queries
		);
		docs.push(...(res.documents as T[]));
		if (res.documents.length < PAGE_SIZE) break;
	}
	return docs;
}

export interface AnalyticsRaw {
	sessions: SessionDoc[];
	sectionViews: SectionViewDoc[];
	projectClicks: ProjectClickDoc[];
}

export async function fetchAnalytics(range: DateRange): Promise<AnalyticsRaw> {
	const since = rangeToDate(range);
	const [sessions, sectionViews, projectClicks] = await Promise.all([
		fetchAll<SessionDoc>(SESSIONS_COLLECTION_ID, since),
		fetchAll<SectionViewDoc>(SECTION_VIEWS_COLLECTION_ID, since),
		fetchAll<ProjectClickDoc>(PROJECT_LINK_CLICKS_COLLECTION_ID, since),
	]);
	return { sessions, sectionViews, projectClicks };
}

// ---------------------------------------------------------------------------
// Derived metrics
// ---------------------------------------------------------------------------
export interface SectionMetric {
	sectionId: string;
	label: string;
	views: number;
	totalTime: number;
	avgTime: number;
}

export interface ProjectMetric {
	projectId: string;
	total: number;
	visit: number;
	github: number;
	star: number;
	fork: number;
}

export interface ComputedMetrics {
	totalSessions: number;
	uniqueVisitors: number;
	avgDuration: number; // seconds
	bounceRate: number; // percentage
	avgScrollDepth: number; // percentage
	totalSectionViews: number;
	totalClicks: number;
	sessionsByDay: { date: string; count: number }[];
	sections: SectionMetric[];
	scrollBuckets: { label: string; count: number }[];
	clicksByType: { visit: number; github: number; star: number; fork: number };
	topProjects: ProjectMetric[];
}

const mean = (nums: number[]): number =>
	nums.length ? nums.reduce((a, b) => a + b, 0) / nums.length : 0;

export function computeMetrics(raw: AnalyticsRaw): ComputedMetrics {
	const { sessions, sectionViews, projectClicks } = raw;

	const totalSessions = sessions.length;
	const uniqueVisitors = new Set(sessions.map((s) => s.sessionId)).size;

	const durations = sessions
		.map((s) => s.totalTime ?? 0)
		.filter((t) => t > 0);
	const avgDuration = Math.round(mean(durations));

	const bounces = sessions.filter((s) => s.isBounce).length;
	const bounceRate = totalSessions ? Math.round((bounces / totalSessions) * 100) : 0;

	const avgScrollDepth = Math.round(
		mean(sessions.map((s) => s.scrollDepth ?? 0))
	);

	// Sessions grouped by calendar day.
	const dayMap = new Map<string, number>();
	sessions.forEach((s) => {
		const day = (s.startedAt ?? s.$createdAt).slice(0, 10);
		dayMap.set(day, (dayMap.get(day) ?? 0) + 1);
	});
	const sessionsByDay = Array.from(dayMap.entries())
		.map(([date, count]) => ({ date, count }))
		.sort((a, b) => a.date.localeCompare(b.date));

	// Section engagement.
	const sectionAgg = new Map<string, { views: number; totalTime: number }>();
	sectionViews.forEach((v) => {
		const cur = sectionAgg.get(v.sectionId) ?? { views: 0, totalTime: 0 };
		cur.views += 1;
		cur.totalTime += v.timeSpent ?? 0;
		sectionAgg.set(v.sectionId, cur);
	});
	const sections: SectionMetric[] = SECTION_ORDER.map((id) => {
		const agg = sectionAgg.get(id) ?? { views: 0, totalTime: 0 };
		return {
			sectionId: id,
			label: SECTION_LABELS[id] ?? id,
			views: agg.views,
			totalTime: agg.totalTime,
			avgTime: agg.views ? Math.round(agg.totalTime / agg.views) : 0,
		};
	});

	// Scroll-depth distribution.
	const buckets = [
		{ label: '0–25%', min: 0, max: 25, count: 0 },
		{ label: '25–50%', min: 25, max: 50, count: 0 },
		{ label: '50–75%', min: 50, max: 75, count: 0 },
		{ label: '75–100%', min: 75, max: 101, count: 0 },
	];
	sessions.forEach((s) => {
		const d = s.scrollDepth ?? 0;
		const bucket = buckets.find((b) => d >= b.min && d < b.max);
		if (bucket) bucket.count += 1;
	});
	const scrollBuckets = buckets.map(({ label, count }) => ({ label, count }));

	// Project link clicks.
	const clicksByType = { visit: 0, github: 0, star: 0, fork: 0 };
	const projectAgg = new Map<string, ProjectMetric>();
	projectClicks.forEach((c) => {
		if (c.linkType in clicksByType) clicksByType[c.linkType] += 1;
		const cur =
			projectAgg.get(c.projectId) ??
			({
				projectId: c.projectId,
				total: 0,
				visit: 0,
				github: 0,
				star: 0,
				fork: 0,
			} as ProjectMetric);
		cur.total += 1;
		if (c.linkType in cur) cur[c.linkType] += 1;
		projectAgg.set(c.projectId, cur);
	});
	const topProjects = Array.from(projectAgg.values())
		.sort((a, b) => b.total - a.total)
		.slice(0, 8);

	return {
		totalSessions,
		uniqueVisitors,
		avgDuration,
		bounceRate,
		avgScrollDepth,
		totalSectionViews: sectionViews.length,
		totalClicks: projectClicks.length,
		sessionsByDay,
		sections,
		scrollBuckets,
		clicksByType,
		topProjects,
	};
}

/** Formats seconds as "m:ss" or "h:mm:ss". */
export function formatDuration(seconds: number): string {
	if (!seconds || seconds < 0) return '0s';
	const h = Math.floor(seconds / 3600);
	const m = Math.floor((seconds % 3600) / 60);
	const s = seconds % 60;
	if (h > 0) return `${h}h ${m}m`;
	if (m > 0) return `${m}m ${s}s`;
	return `${s}s`;
}
