import { useEffect, useRef, useCallback } from 'react';
import { analyticsService } from '../services/analytics';
import { throttle } from '../utils/throttle';

interface UseTrackSectionProps {
	sectionId: string;
	threshold?: number;
	minViewTime?: number; // Minimum visible time (ms) before a view is recorded
}

/**
 * Tracks how long a section is actually visible. A view is recorded once on
 * EXIT (intersection out, tab hidden, or unmount) using the real elapsed time.
 *
 * Previously this fired a flat 5-second "long view" event and then suppressed
 * the real exit duration, so every engaged section reported exactly 5s. That
 * cap is gone — durations now reflect true time-on-section.
 */
export const useTrackSection = ({
	sectionId,
	threshold = 0.5,
	minViewTime = 1000, // 1 second minimum to filter out incidental glances
}: UseTrackSectionProps) => {
	const sectionRef = useRef<HTMLElement | null>(null);
	const isVisibleRef = useRef<boolean>(false);
	const enterTimeRef = useRef<Date | null>(null);

	const sendDurationData = useCallback(
		(exitTime: Date) => {
			if (!enterTimeRef.current) return;
			const elapsedMs = exitTime.getTime() - enterTimeRef.current.getTime();
			if (elapsedMs < minViewTime) return; // Too short to count.

			const duration = Math.round(elapsedMs / 1000);
			analyticsService.trackSectionViewDuration(
				sectionId,
				enterTimeRef.current,
				duration
			);
		},
		[sectionId, minViewTime]
	);

	// Shared exit handler: record the real time spent, then reset.
	const handleExit = useCallback(() => {
		if (!isVisibleRef.current || !enterTimeRef.current) return;
		isVisibleRef.current = false;
		sendDurationData(new Date());
		enterTimeRef.current = null;
	}, [sendDurationData]);

	useEffect(() => {
		if (typeof window === 'undefined' || !window.IntersectionObserver) {
			return;
		}

		const handleIntersectCallback = (entries: IntersectionObserverEntry[]) => {
			// Ignore intersection changes while the tab is hidden; the
			// visibility handler already records the exit.
			if (document.visibilityState === 'hidden') return;

			const [entry] = entries;

			if (entry.isIntersecting && !isVisibleRef.current) {
				// Entered the viewport.
				isVisibleRef.current = true;
				enterTimeRef.current = new Date();
			} else if (!entry.isIntersecting && isVisibleRef.current) {
				// Left the viewport — record the real duration.
				handleExit();
			}
		};

		const handleVisibilityChange = () => {
			// Tab hidden while the section was visible counts as an exit so the
			// time isn't lost (and idle background time isn't over-counted).
			if (document.visibilityState === 'hidden') {
				handleExit();
			}
		};

		const handleIntersect = throttle(
			handleIntersectCallback as (...args: unknown[]) => unknown,
			200
		);
		const observer = new IntersectionObserver(
			handleIntersect as IntersectionObserverCallback,
			{ threshold, rootMargin: '0px' }
		);

		const node = sectionRef.current;
		if (node) observer.observe(node);
		document.addEventListener('visibilitychange', handleVisibilityChange);

		return () => {
			document.removeEventListener('visibilitychange', handleVisibilityChange);
			if (node) observer.unobserve(node);
			// Record the duration if the section is still visible at unmount.
			handleExit();
		};
	}, [sectionId, threshold, minViewTime, sendDurationData, handleExit]);

	return sectionRef;
};
