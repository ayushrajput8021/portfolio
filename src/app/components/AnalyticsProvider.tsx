'use client';

import React, { useEffect } from 'react';
import { analyticsService } from '../services/analytics';
import { useScrollTracker } from '../hooks/useScrollTracker';
import { account } from '../services/appwrite'; // Import the account service

interface AnalyticsProviderProps {
	children: React.ReactNode;
}

const AnalyticsProvider: React.FC<AnalyticsProviderProps> = ({ children }) => {
	// Initialize scroll tracking
	useScrollTracker();

	useEffect(() => {
		// Create an anonymous session on mount
		const initializeSession = async () => {
			try {
				await account.get(); // Check if a session exists
			} catch (error) {
				console.error('Failed to get session:', error);
				// If no session, create an anonymous one
				try {
					await account.createAnonymousSession();
					console.log('Anonymous session created successfully.');
				} catch (sessionError) {
					console.error('Failed to create anonymous session:', sessionError);
				}
			}
			// Session exists or was created, now get/start the analytics session
			analyticsService.getSessionId();
		};

		initializeSession();

		// Flush the latest session state when the tab is hidden. We do NOT end
		// or clear the session here, so a quick tab switch continues the same
		// session instead of spawning a brand-new one on return.
		const handleVisibilityChange = () => {
			if (document.visibilityState === 'hidden') {
				analyticsService.flushSession({ keepalive: true });
			} else if (document.visibilityState === 'visible') {
				// Returning to the tab counts as activity; refresh the idle clock.
				analyticsService.touchSession();
			}
		};

		// Final flush when the page is actually being torn down. `pagehide`
		// is more reliable than `beforeunload` (fires on mobile/bfcache too).
		const handlePageHide = () => {
			analyticsService.flushSession({ keepalive: true });
		};

		document.addEventListener('visibilitychange', handleVisibilityChange);
		window.addEventListener('pagehide', handlePageHide);

		return () => {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
			window.removeEventListener('pagehide', handlePageHide);
			analyticsService.flushSession();
		};
	}, []);

	return <>{children}</>;
};

export default AnalyticsProvider;
