import type { Variants } from 'framer-motion';

// Shared scroll-reveal variants used across redesigned sections.
// Easing is a soft "out-expo" curve for a polished, non-bouncy feel.
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const fadeUp: Variants = {
	hidden: { opacity: 0, y: 24 },
	visible: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.6, ease: EASE_OUT },
	},
};

export const fadeIn: Variants = {
	hidden: { opacity: 0 },
	visible: { opacity: 1, transition: { duration: 0.6, ease: EASE_OUT } },
};

export const scaleIn: Variants = {
	hidden: { opacity: 0, scale: 0.96 },
	visible: {
		opacity: 1,
		scale: 1,
		transition: { duration: 0.5, ease: EASE_OUT },
	},
};

// Parent that staggers its direct children (each child should use `fadeUp`/`fadeIn`).
export const staggerContainer: Variants = {
	hidden: {},
	visible: {
		transition: { staggerChildren: 0.09, delayChildren: 0.05 },
	},
};

// Standard viewport config: animate once, when ~20% is on screen.
export const viewportOnce = { once: true, amount: 0.2 } as const;
