'use client';
import { Particles } from '@/app/components/ui/particles';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';
import { GithubIcon } from '@/app/components/Icons/GithubIcon';
import { GITHUB_URL, RESUME_URL } from '@/app/utils/constants';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowDown, FileText } from 'lucide-react';

const STATS = [
	{ value: '1.5+', label: 'Years experience' },
	{ value: '8+', label: 'Projects shipped' },
	{ value: '∞', label: 'Lines of code' },
];

function scrollTo(id: string) {
	document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function HeroSection() {
	const { resolvedTheme } = useTheme();
	const [color, setColor] = useState('#ededed');
	// Fewer animated particles on small screens to cut main-thread work on mobile.
	const [quantity, setQuantity] = useState(70);
	const sectionRef = useTrackSection({ sectionId: SectionId.HERO });

	useEffect(() => {
		// Monochrome particles: light on dark, dark on light.
		setColor(resolvedTheme === 'dark' ? '#ededed' : '#171717');
	}, [resolvedTheme]);

	useEffect(() => {
		const setForViewport = () =>
			setQuantity(window.innerWidth < 768 ? 25 : 70);
		setForViewport();
		window.addEventListener('resize', setForViewport);
		return () => window.removeEventListener('resize', setForViewport);
	}, []);

	return (
		<section
			id='hero'
			ref={sectionRef}
			className='relative flex min-h-screen items-center justify-center overflow-hidden'
		>
			<Particles
				className='absolute inset-0'
				quantity={quantity}
				ease={80}
				size={0.5}
				color={color}
				refresh
			/>

			<div className='relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8'>
				{/* Left — copy. Rendered without a JS entrance animation so the
				    LCP text paints immediately in SSR HTML (critical on mobile). */}
				<div className='space-y-8'>
					<span className='inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-4 py-1.5 text-sm font-medium text-brand'>
						<span className='relative flex h-2 w-2'>
							<span className='absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75' />
							<span className='relative inline-flex h-2 w-2 rounded-full bg-brand' />
						</span>
						Available for opportunities
					</span>

					<div className='space-y-3'>
						<h1 className='font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl'>
							Hi, I&apos;m{' '}
							<span className='text-gradient-accent'>Ayush</span>
						</h1>
						<p className='font-display text-2xl font-semibold text-muted-foreground sm:text-3xl lg:text-4xl'>
							Full&nbsp;Stack Developer
						</p>
					</div>

					<p className='max-w-xl text-lg leading-relaxed text-muted-foreground'>
						I build fast, scalable web applications end-to-end — from
						pixel-perfect React frontends to resilient Node.js backends and
						cloud infrastructure on AWS.
					</p>

					{/* Stats */}
					<div className='flex flex-wrap gap-8'>
						{STATS.map((s) => (
							<div key={s.label}>
								<div className='font-display text-3xl font-bold text-foreground'>
									{s.value}
								</div>
								<div className='text-sm text-muted-foreground'>{s.label}</div>
							</div>
						))}
					</div>

					{/* CTAs */}
					<div className='flex flex-wrap items-center gap-4'>
						<button
							onClick={() => scrollTo('projects')}
							className='group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-secondary px-7 py-3 font-semibold text-brand-foreground shadow-lg shadow-brand/25 transition-all duration-300 hover:shadow-xl hover:shadow-brand/40 hover:brightness-110'
						>
							View my work
							<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
						</button>
						<button
							onClick={() => scrollTo('contact')}
							className='inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-7 py-3 font-semibold text-foreground backdrop-blur transition-all duration-300 hover:border-brand/60 hover:text-brand'
						>
							Get in touch
						</button>
						<div className='flex items-center gap-1'>
							<a
								href={RESUME_URL}
								target='_blank'
								rel='noopener noreferrer'
								aria-label='View résumé'
								className='grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/60 hover:text-brand'
							>
								<FileText className='h-5 w-5' />
							</a>
							<a
								href={GITHUB_URL}
								target='_blank'
								rel='noopener noreferrer'
								aria-label='GitHub profile'
								className='grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/60 hover:text-brand'
							>
								<GithubIcon />
							</a>
						</div>
					</div>
				</div>

				{/* Right — code window card */}
				<motion.div
					initial={{ opacity: 0, y: 24, scale: 0.97 }}
					animate={{ opacity: 1, y: 0, scale: 1 }}
					transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
					className='relative hidden lg:block'
				>
					<div className='absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-brand/20 to-brand-secondary/10 blur-2xl' />
					<motion.div
						animate={{ y: [0, -10, 0] }}
						transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
						className='glow-accent relative overflow-hidden rounded-2xl border border-border bg-card/80 backdrop-blur-xl'
					>
						{/* Title bar */}
						<div className='flex items-center gap-2 border-b border-border px-4 py-3'>
							<span className='h-3 w-3 rounded-full bg-red-400/80' />
							<span className='h-3 w-3 rounded-full bg-yellow-400/80' />
							<span className='h-3 w-3 rounded-full bg-green-400/80' />
							<span className='ml-2 text-xs text-muted-foreground'>
								ayush.ts
							</span>
						</div>
						{/* Code body */}
						<pre className='overflow-x-auto p-6 text-sm leading-relaxed'>
							<code className='font-mono'>
								<span className='text-brand-secondary'>const</span>{' '}
								<span className='text-foreground'>developer</span> = {'{'}
								{'\n'}
								{'  '}name:{' '}
								<span className='text-brand'>&apos;Ayush Rajput&apos;</span>,
								{'\n'}
								{'  '}role:{' '}
								<span className='text-brand'>
									&apos;Full Stack Developer&apos;
								</span>
								,{'\n'}
								{'  '}stack: [
								<span className='text-brand'>&apos;TypeScript&apos;</span>,{' '}
								<span className='text-brand'>&apos;React&apos;</span>,{' '}
								<span className='text-brand'>&apos;Node&apos;</span>],{'\n'}
								{'  '}cloud: [
								<span className='text-brand'>&apos;AWS&apos;</span>,{' '}
								<span className='text-brand'>&apos;Docker&apos;</span>],{'\n'}
								{'  '}openToWork:{' '}
								<span className='text-brand-secondary'>true</span>,{'\n'}
								{'}'};
							</code>
						</pre>
					</motion.div>
				</motion.div>
			</div>

			{/* Scroll cue */}
			<motion.button
				onClick={() => scrollTo('about')}
				initial={{ opacity: 0 }}
				animate={{ opacity: 1 }}
				transition={{ delay: 1 }}
				aria-label='Scroll to about'
				className='absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-brand sm:flex'
			>
				<span className='text-xs'>Scroll</span>
				<ArrowDown className='h-4 w-4 animate-bounce' />
			</motion.button>
		</section>
	);
}
