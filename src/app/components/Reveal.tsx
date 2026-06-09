'use client';

import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from './motion';

type RevealProps = {
	children: React.ReactNode;
	className?: string;
	/** Delay before the reveal animation starts (seconds). */
	delay?: number;
};

/**
 * Single fade-up reveal on scroll. Drop-in for any block that should
 * animate in once when it enters the viewport.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
	return (
		<motion.div
			className={className}
			variants={fadeUp}
			initial='hidden'
			whileInView='visible'
			viewport={viewportOnce}
			transition={delay ? { delay } : undefined}
		>
			{children}
		</motion.div>
	);
}

/**
 * Container that staggers its direct children. Each child should be a
 * `RevealItem` (or any element using the `fadeUp` variant).
 */
export function RevealGroup({ children, className }: RevealProps) {
	return (
		<motion.div
			className={className}
			variants={staggerContainer}
			initial='hidden'
			whileInView='visible'
			viewport={viewportOnce}
		>
			{children}
		</motion.div>
	);
}

export function RevealItem({ children, className }: RevealProps) {
	return (
		<motion.div className={className} variants={fadeUp}>
			{children}
		</motion.div>
	);
}
