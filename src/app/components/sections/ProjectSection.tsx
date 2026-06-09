'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useTrackSection } from '@/app/hooks/useTrackSection';
import { SectionId } from '@/app/services/appwrite';
import { analyticsService } from '@/app/services/analytics';
import { slugify } from '@/app/utils/slug';
import { useState, useEffect } from 'react';
import { ArrowRight, ArrowUpRight, Github, Loader2 } from 'lucide-react';

// Project types
export type ProjectType =
	| 'Backend Projects'
	| 'Frontend Projects'
	| 'Full Stack Projects';

export interface Project {
	title: string;
	description: string;
	url: string;
	githubUrl?: string;
	image: string[];
	tech: string[];
	isVertical: boolean;
	priority: number;
	type: ProjectType;
	status?: 'live' | 'building' | 'completed';
	isFeatured: boolean;
	wantToShow: boolean;
	// Optional case-study fields (rendered on /projects/[slug])
	slug?: string;
	year?: string;
	role?: string;
	longDescription?: string;
	problem?: string;
	approach?: string;
	results?: string[];
	highlights?: string[];
	metrics?: ProjectMetric[];
}

// Headline metric card shown on the case-study page (e.g. "40%" / "faster loads")
export interface ProjectMetric {
	value: string;
	label: string;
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
					sizes='(max-width: 768px) 100vw, 50vw'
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

export default function ProjectSection() {
	const sectionRef = useTrackSection({ sectionId: SectionId.PROJECTS });
	const [projects, setProjects] = useState<Project[]>([]);
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		fetch('/api/projects')
			.then((res) => res.json())
			.then((data) => setProjects(data.projects || []))
			.catch((error) => console.error('Error fetching projects:', error))
			.finally(() => setIsLoading(false));
	}, []);

	const featured = projects
		.filter((p) => p.isFeatured && p.wantToShow)
		.sort((a, b) => a.priority - b.priority)
		.slice(0, 4);

	return (
		<section id='projects' ref={sectionRef} className='py-20 sm:py-28'>
			<div className='mx-auto max-w-6xl px-4 sm:px-6 lg:px-8'>
				<div className='mb-12 text-center'>
					<p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand'>
						Work
					</p>
					<h2 className='font-display text-3xl font-bold sm:text-4xl'>
						Featured <span className='text-gradient-accent'>projects</span>
					</h2>
					<p className='mx-auto mt-3 max-w-2xl text-muted-foreground'>
						A selection of things I&apos;ve designed, built, and shipped.
					</p>
				</div>

				{isLoading ? (
					<div className='grid gap-6 md:grid-cols-2'>
						{[0, 1, 2, 3].map((i) => (
							<div
								key={i}
								className='animate-pulse overflow-hidden rounded-2xl border border-border bg-card/50'
							>
								<div className='aspect-[16/10] bg-secondary' />
								<div className='space-y-3 p-5'>
									<div className='h-5 w-1/2 rounded bg-secondary' />
									<div className='h-4 w-full rounded bg-secondary' />
									<div className='h-4 w-3/4 rounded bg-secondary' />
								</div>
							</div>
						))}
					</div>
				) : (
					<div className='grid gap-6 md:grid-cols-2'>
						{featured.map((project) => (
							<ProjectCard key={project.title} project={project} />
						))}
					</div>
				)}

				<div className='mt-12 text-center'>
					<Link
						href='/projects'
						className='group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-secondary px-7 py-3 font-semibold text-brand-foreground shadow-lg shadow-brand/25 transition-all duration-300 hover:shadow-xl hover:shadow-brand/40 hover:brightness-110'
					>
						View all projects
						<ArrowRight className='h-4 w-4 transition-transform group-hover:translate-x-1' />
					</Link>
				</div>
			</div>
		</section>
	);
}
