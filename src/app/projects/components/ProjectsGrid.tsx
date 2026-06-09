'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Github, Loader2 } from 'lucide-react';
import type { Project } from '@/app/components/sections/ProjectSection';
import { analyticsService } from '@/app/services/analytics';
import { slugify } from '@/app/utils/slug';

const FILTERS = [
	'All',
	'Full Stack Projects',
	'Frontend Projects',
	'Backend Projects',
] as const;

export default function ProjectsGrid({ projects }: { projects: Project[] }) {
	const [filter, setFilter] = useState<(typeof FILTERS)[number]>('All');

	const sorted = useMemo(
		() => [...projects].sort((a, b) => a.priority - b.priority),
		[projects]
	);

	const visible = useMemo(
		() => (filter === 'All' ? sorted : sorted.filter((p) => p.type === filter)),
		[sorted, filter]
	);

	const counts = useMemo(() => {
		const map: Record<string, number> = { All: sorted.length };
		sorted.forEach((p) => {
			map[p.type] = (map[p.type] ?? 0) + 1;
		});
		return map;
	}, [sorted]);

	return (
		<>
			{/* Filter bar */}
			<div className='mb-10 flex flex-wrap justify-center gap-2'>
				{FILTERS.map((f) => {
					const count = counts[f] ?? 0;
					if (f !== 'All' && count === 0) return null;
					return (
						<button
							key={f}
							onClick={() => setFilter(f)}
							className={`rounded-full border px-4 py-2 text-sm font-medium transition-all ${
								filter === f
									? 'border-brand bg-brand/10 text-brand'
									: 'border-border text-muted-foreground hover:border-brand/40 hover:text-foreground'
							}`}
						>
							{f.replace(' Projects', '')}
							<span className='ml-1.5 text-xs opacity-60'>{count}</span>
						</button>
					);
				})}
			</div>

			{visible.length === 0 ? (
				<p className='py-20 text-center text-muted-foreground'>
					No projects in this category yet.
				</p>
			) : (
				<div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
					{visible.map((project) => (
						<ProjectCard key={project.title} project={project} />
					))}
				</div>
			)}
		</>
	);
}

function ProjectCard({ project }: { project: Project }) {
	const slug = project.slug ?? slugify(project.title);
	const track = (linkType: 'visit' | 'github') =>
		analyticsService.trackProjectLinkClick(project.title, linkType);

	return (
		<article className='group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card/70 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-xl hover:shadow-brand/10'>
			<Link
				href={`/projects/${slug}`}
				className='relative block aspect-[16/10] overflow-hidden bg-secondary'
				aria-label={`View ${project.title} case study`}
			>
				<Image
					src={project.image[0]}
					alt={project.title}
					fill
					sizes='(max-width: 768px) 100vw, 33vw'
					className='object-cover object-top transition-transform duration-500 group-hover:scale-105'
				/>
				<div className='absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-60' />
				{project.status === 'building' && (
					<span className='absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-brand backdrop-blur'>
						<Loader2 className='h-3 w-3 animate-spin' /> In progress
					</span>
				)}
				<span className='absolute right-3 top-3 rounded-full bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground backdrop-blur'>
					{project.type.replace(' Projects', '')}
				</span>
			</Link>

			<div className='flex flex-1 flex-col p-5'>
				<h3 className='font-display text-lg font-bold transition-colors group-hover:text-brand'>
					<Link href={`/projects/${slug}`}>{project.title}</Link>
				</h3>
				<p className='mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground'>
					{project.description}
				</p>

				<div className='mt-3 flex flex-wrap gap-1.5'>
					{project.tech.slice(0, 4).map((tech) => (
						<span
							key={tech}
							className='rounded-full border border-border bg-secondary px-2 py-0.5 text-xs font-medium text-muted-foreground'
						>
							{tech}
						</span>
					))}
					{project.tech.length > 4 && (
						<span className='rounded-full px-2 py-0.5 text-xs font-medium text-muted-foreground'>
							+{project.tech.length - 4}
						</span>
					)}
				</div>

				<div className='mt-4 flex items-center gap-4 border-t border-border pt-4'>
					<Link
						href={`/projects/${slug}`}
						className='inline-flex items-center gap-1 text-sm font-semibold text-brand transition-colors hover:text-brand-secondary'
					>
						Case study
						<ArrowRight className='h-4 w-4' />
					</Link>
					<div className='ml-auto flex items-center gap-1'>
						{project.status === 'live' && (
							<a
								href={project.url}
								target='_blank'
								rel='noopener noreferrer'
								onClick={() => track('visit')}
								aria-label={`Visit ${project.title} live site`}
								className='grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/60 hover:text-brand'
							>
								<ArrowUpRight className='h-4 w-4' />
							</a>
						)}
						{project.githubUrl && project.githubUrl !== '#' && (
							<a
								href={project.githubUrl}
								target='_blank'
								rel='noopener noreferrer'
								onClick={() => track('github')}
								aria-label={`${project.title} on GitHub`}
								className='grid h-8 w-8 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-brand/60 hover:text-brand'
							>
								<Github className='h-4 w-4' />
							</a>
						)}
					</div>
				</div>
			</div>
		</article>
	);
}
