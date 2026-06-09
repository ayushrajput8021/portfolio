import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { redisService } from '@/app/services/redis';
import ProjectsGrid from './components/ProjectsGrid';

export const metadata: Metadata = {
	title: 'Projects — Ayush Rajput',
	description:
		'A complete collection of projects designed, built, and shipped by Ayush Rajput — from EV-charging mobile apps to enterprise dashboards and eCommerce platforms.',
};

// Always reflect the latest data from Redis.
export const dynamic = 'force-dynamic';

export default async function ProjectsIndexPage() {
	const all = await redisService.getAllProjects();
	const projects = all.filter((p) => p.wantToShow !== false);

	return (
		<div className='relative min-h-screen w-full overflow-x-hidden bg-background text-foreground'>
			{/* Backdrop */}
			<div
				aria-hidden='true'
				className='pointer-events-none fixed inset-0 z-0 overflow-hidden'
			>
				<div className='absolute inset-0 bg-grid' />
				<div className='bg-aurora' />
			</div>

			<main className='relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8'>
				<Link
					href='/'
					className='mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand'
				>
					<ArrowLeft className='h-4 w-4' />
					Home
				</Link>

				<div className='mb-12 text-center'>
					<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
						Work
					</p>
					<h1 className='font-display text-4xl font-bold sm:text-5xl'>
						All <span className='text-gradient-accent'>projects</span>
					</h1>
					<p className='mx-auto mt-3 max-w-2xl text-muted-foreground'>
						Everything I&apos;ve designed, built, and shipped — click any card for
						the full case study.
					</p>
				</div>

				<ProjectsGrid projects={projects} />
			</main>
		</div>
	);
}
