const easing = 'cubic-bezier(0.22, 1, 0.36, 1)';

// The mobile comparison has its own scrollport above the picker. All other views
// use the document. Keep the default CSS visible even if this effect never runs.
export function installReferenceReveals(root: HTMLElement) {
	const reduced = matchMedia('(prefers-reduced-motion: reduce)');
	const animations = new Map<HTMLElement, Animation>();
	const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
	const nested = () => getComputedStyle(root).overflowY === 'auto';
	const scrollTop = () => (nested() ? root.scrollTop : window.scrollY);
	const viewport = () => (nested() ? root.clientHeight : innerHeight);
	const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
	const fresh = !location.hash && !scrollTop() && navigation?.type !== 'back_forward';
	let observer: IntersectionObserver | undefined;
	let lastTop = scrollTop();
	let active = true;

	// Native restoration can run before the offline root mounts, and does not
	// reliably restore the inner scrollport on a comparison-page reload.
	const positionKey = 'brief:last-position';
	function rememberPosition() {
		try {
			sessionStorage.setItem(positionKey, JSON.stringify({ url: location.href, top: scrollTop() }));
		} catch {
			// File previews may disallow storage. Native restoration still applies.
		}
		stop();
	}

	function restorePosition() {
		if (navigation?.type !== 'reload' || scrollTop()) return;
		try {
			const saved = JSON.parse(sessionStorage.getItem(positionKey) ?? 'null');
			if (saved?.url === location.href && saved.top > 0) {
				(nested() ? root : window).scrollTo({ top: saved.top, behavior: 'instant' });
				lastTop = scrollTop();
			}
		} catch {
			// Leave the browser's position intact when storage is unavailable.
		}
	}

	function finish(element: HTMLElement) {
		element.dataset.revealPlayed = 'true';
		const animation = animations.get(element);
		if (animation) {
			animation.onfinish = null;
			animation.cancel();
			animations.delete(element);
		}
	}

	function play(element: HTMLElement, transform: string, duration: number, delay: number, opacity = 1) {
		if (!element.animate || reduced.matches || document.hidden) return;
		const animation = element.animate(
			[{ transform, opacity }, { transform: 'none', opacity: 1 }],
			{ duration, delay, easing, fill: 'backwards' }
		);
		animations.set(element, animation);
		animation.onfinish = () => finish(element);
	}

	function observe() {
		if (!window.IntersectionObserver || reduced.matches || document.hidden) {
			groups.forEach(finish);
			return;
		}
		const height = viewport();
		observer = new IntersectionObserver((entries, current) => {
			if (!active || current !== observer) return;
			let cards = 0;
			let skills = 0;
			for (const entry of entries) {
				if (!entry.isIntersecting) continue;
				const element = entry.target as HTMLElement;
				current.unobserve(element);
				if (element.dataset.revealPlayed) continue;
				element.dataset.revealPlayed = 'true';
				if (reduced.matches || document.hidden || entry.boundingClientRect.bottom <= 0) continue;
				switch (element.dataset.reveal) {
					case 'slide':
						play(element, innerWidth <= 740 ? 'translateX(6px)' : 'translateX(12px)', 500, 0, 0.7);
						break;
					case 'settle':
						play(element, 'translateY(6px)', 480, Math.min(skills++ * 60, 180), 0.75);
						break;
					default:
						play(element, 'translateY(8px)', 480, Math.min(cards++ * 70, 140), 0.7);
				}
			}
		}, { root: nested() ? root : null, threshold: 0, rootMargin: '0px 0px 96px 0px' });
		for (const group of groups) {
			if (group.dataset.revealPlayed) continue;
			if (group.getBoundingClientRect().top < height) finish(group);
			else observer.observe(group);
		}
	}

	function finishPlaying() {
		animations.forEach((_, element) => finish(element));
	}

	function stop() {
		observer?.disconnect();
		observer = undefined;
		finishPlaying();
		groups.forEach(finish);
	}

	function resize() {
		observer?.disconnect();
		finishPlaying();
		lastTop = scrollTop();
		observe();
	}

	function scroll() {
		const top = scrollTop();
		if (Math.abs(top - lastTop) > viewport() / 3) {
			finishPlaying();
			// A jump can skip entire groups between observer deliveries.
			for (const group of groups) {
				if (!group.dataset.revealPlayed && group.getBoundingClientRect().top < viewport()) {
					observer?.unobserve(group);
					finish(group);
				}
			}
		}
		lastTop = top;
	}

	// Waiting one frame lets React finish mounting and avoids a second entrance
	// in strict mode. A painted heading only moves, it never dims after hydration.
	const start = requestAnimationFrame(() => {
		restorePosition();
		if (fresh && !scrollTop() && !location.hash && !reduced.matches) {
			const painted = performance.getEntriesByName('first-contentful-paint').length > 0;
			const enter = (selector: string, y: number, duration: number, delay: number, alpha: number) => {
				root.querySelectorAll<HTMLElement>(selector).forEach(element => {
					if (element.getBoundingClientRect().top < viewport()) {
						play(element, 'translateY(' + y + 'px)', duration, delay, painted ? 1 : alpha);
					}
				});
			};
			enter('.intro h1', 12, 520, 0, 0.65);
			enter('.intro p, .explore', 12, 520, 70, 0.65);
			enter('.brief-tool, .edition [data-ui], .field-portrait', 8, 590, 90, 0.7);
			enter('.facts', 8, 590, 160, 0.7);
		}
		observe();
	});

	reduced.addEventListener('change', stop);
	window.addEventListener('resize', resize);
	window.addEventListener('scroll', scroll, { capture: true, passive: true });
	window.addEventListener('pagehide', rememberPosition);
	return () => {
		active = false;
		cancelAnimationFrame(start);
		observer?.disconnect();
		finishPlaying();
		reduced.removeEventListener('change', stop);
		window.removeEventListener('resize', resize);
		window.removeEventListener('scroll', scroll, true);
		window.removeEventListener('pagehide', rememberPosition);
	};
}
