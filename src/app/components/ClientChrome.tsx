'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUpIcon } from 'lucide-react';
import { useTheme } from 'next-themes';
import SunIcon from '@/app/components/Icons/SunIcon';
import MoonIcon from '@/app/components/Icons/MoonIcon';

const fabStyles =
	'group fixed z-50 grid place-items-center h-10 w-10 rounded-full border border-border bg-card/70 backdrop-blur text-foreground shadow-lg transition-all duration-300 hover:border-brand/60 hover:text-brand hover:shadow-brand/20';

/**
 * Client-only page chrome: scroll-progress bar, theme toggle and
 * scroll-to-top button. Kept as a small island so the rest of the
 * home page can render on the server for fast LCP + crawlable HTML.
 */
export default function ClientChrome() {
	const { resolvedTheme, setTheme } = useTheme();
	const { scrollYProgress } = useScroll();
	const [showTop, setShowTop] = useState(false);
	const [mounted, setMounted] = useState(false);

	useEffect(() => setMounted(true), []);

	useEffect(() => {
		let raf = 0;
		const onScroll = () => {
			cancelAnimationFrame(raf);
			raf = requestAnimationFrame(() => setShowTop(window.scrollY > 400));
		};
		window.addEventListener('scroll', onScroll, { passive: true });
		onScroll();
		return () => {
			window.removeEventListener('scroll', onScroll);
			cancelAnimationFrame(raf);
		};
	}, []);

	const toggleTheme = () =>
		setTheme(resolvedTheme === 'dark' ? 'light' : 'dark');

	return (
		<>
			{/* Scroll progress bar */}
			<motion.div
				className='fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-gradient-to-r from-brand to-brand-secondary'
				style={{ scaleX: scrollYProgress }}
				aria-hidden='true'
			/>

			{/* Theme toggle */}
			<button
				onClick={toggleTheme}
				className={`${fabStyles} right-4 top-4`}
				aria-label='Toggle color theme'
			>
				{mounted && resolvedTheme === 'dark' ? <SunIcon /> : <MoonIcon />}
			</button>

			{/* Scroll to top */}
			{showTop && (
				<motion.button
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
					className={`${fabStyles} bottom-24 right-4 md:bottom-6`}
					aria-label='Scroll to top'
				>
					<ArrowUpIcon className='h-4 w-4' />
				</motion.button>
			)}
		</>
	);
}
