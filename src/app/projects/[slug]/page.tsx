import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
	ArrowLeft,
	Calendar,
	UserCircle,
	Layers,
	Target,
	Lightbulb,
	CheckCircle2,
	Sparkles,
	Loader2,
} from 'lucide-react';
import { redisService } from '@/app/services/redis';
import { slugify } from '@/app/utils/slug';
import ProjectGallery from '../components/ProjectGallery';
import ProjectActions from '../components/ProjectActions';

interface PageProps {
	params: { slug: string };
}

export async function generateMetadata({
	params,
}: PageProps): Promise<Metadata> {
	const project = await redisService.getProjectBySlug(params.slug);
	if (!project) return { title: 'Project not found' };

	const description = project.longDescription ?? project.description;
	return {
		title: `${project.title} — Ayush Rajput`,
		description,
		openGraph: {
			title: project.title,
			description,
			images: project.image?.[0] ? [{ url: project.image[0] }] : undefined,
			type: 'article',
		},
	};
}

const statusLabel: Record<string, string> = {
	live: 'Live',
	building: 'In progress',
	completed: 'Completed',
};

export default async function ProjectDetailPage({ params }: PageProps) {
	const project = await redisService.getProjectBySlug(params.slug);
	if (!project || project.wantToShow === false) notFound();

	const slug = project.slug ?? slugify(project.title);
	const hasNarrative =
		project.problem || project.approach || (project.results?.length ?? 0) > 0;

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

			<main className='relative z-10 mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8'>
				{/* Back link */}
				<Link
					href='/projects'
					className='mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand'
				>
					<ArrowLeft className='h-4 w-4' />
					All projects
				</Link>

				{/* Header */}
				<header className='mb-10'>
					<div className='mb-4 flex flex-wrap items-center gap-2'>
						<span className='rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand'>
							{project.type.replace(' Projects', '')}
						</span>
						{project.status && (
							<span className='inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground'>
								{project.status === 'building' && (
									<Loader2 className='h-3 w-3 animate-spin' />
								)}
								{statusLabel[project.status] ?? project.status}
							</span>
						)}
					</div>

					<h1 className='font-display text-4xl font-bold sm:text-5xl'>
						{project.title}
					</h1>
					<p className='mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground'>
						{project.description}
					</p>

					{/* Meta row */}
					<div className='mt-6 flex flex-wrap gap-x-8 gap-y-3 text-sm'>
						{project.year && (
							<span className='inline-flex items-center gap-2 text-muted-foreground'>
								<Calendar className='h-4 w-4 text-brand' /> {project.year}
							</span>
						)}
						{project.role && (
							<span className='inline-flex items-center gap-2 text-muted-foreground'>
								<UserCircle className='h-4 w-4 text-brand' /> {project.role}
							</span>
						)}
						{project.tech.length > 0 && (
							<span className='inline-flex items-center gap-2 text-muted-foreground'>
								<Layers className='h-4 w-4 text-brand' />
								{project.tech.length} technologies
							</span>
						)}
					</div>

					<div className='mt-8'>
						<ProjectActions
							title={project.title}
							url={project.url}
							githubUrl={project.githubUrl}
							status={project.status}
						/>
					</div>
				</header>

				{/* Gallery */}
				<section className='mb-12'>
					<ProjectGallery images={project.image} title={project.title} />
				</section>

				{/* Metric cards */}
				{project.metrics && project.metrics.length > 0 && (
					<section className='mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4'>
						{project.metrics.map((m, i) => (
							<div
								key={i}
								className='rounded-2xl border border-border bg-card/60 p-5 text-center'
							>
								<p className='font-display text-3xl font-bold text-gradient-accent'>
									{m.value}
								</p>
								<p className='mt-1 text-xs font-medium uppercase tracking-wide text-muted-foreground'>
									{m.label}
								</p>
							</div>
						))}
					</section>
				)}

				<div className='grid gap-12 lg:grid-cols-[1fr_280px]'>
					{/* Main column */}
					<div className='space-y-12'>
						{/* Overview */}
						{project.longDescription && (
							<section>
								<h2 className='mb-4 font-display text-2xl font-bold'>Overview</h2>
								<div className='space-y-4 text-base leading-relaxed text-muted-foreground'>
									{project.longDescription
										.split('\n')
										.filter(Boolean)
										.map((para, i) => (
											<p key={i}>{para}</p>
										))}
								</div>
							</section>
						)}

						{/* Narrative case study */}
						{hasNarrative && (
							<section className='space-y-10'>
								{project.problem && (
									<NarrativeBlock
										icon={<Target className='h-5 w-5' />}
										title='The problem'
										body={project.problem}
									/>
								)}
								{project.approach && (
									<NarrativeBlock
										icon={<Lightbulb className='h-5 w-5' />}
										title='The approach'
										body={project.approach}
									/>
								)}
								{project.results && project.results.length > 0 && (
									<div>
										<div className='mb-4 flex items-center gap-3'>
											<span className='grid h-9 w-9 place-items-center rounded-lg bg-brand/10 text-brand'>
												<CheckCircle2 className='h-5 w-5' />
											</span>
											<h2 className='font-display text-2xl font-bold'>Results</h2>
										</div>
										<ul className='space-y-3'>
											{project.results.map((r, i) => (
												<li key={i} className='flex items-start gap-3'>
													<CheckCircle2 className='mt-0.5 h-5 w-5 shrink-0 text-brand' />
													<span className='leading-relaxed text-muted-foreground'>
														{r}
													</span>
												</li>
											))}
										</ul>
									</div>
								)}
							</section>
						)}
					</div>

					{/* Sidebar */}
					<aside className='space-y-8 lg:sticky lg:top-10 lg:self-start'>
						{/* Tech stack */}
						<div className='rounded-2xl border border-border bg-card/60 p-6'>
							<h3 className='mb-4 font-display text-lg font-bold'>Tech stack</h3>
							<div className='flex flex-wrap gap-2'>
								{project.tech.map((t) => (
									<span
										key={t}
										className='rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground'
									>
										{t}
									</span>
								))}
							</div>
						</div>

						{/* Highlights */}
						{project.highlights && project.highlights.length > 0 && (
							<div className='rounded-2xl border border-border bg-card/60 p-6'>
								<div className='mb-4 flex items-center gap-2'>
									<Sparkles className='h-4 w-4 text-brand' />
									<h3 className='font-display text-lg font-bold'>Highlights</h3>
								</div>
								<ul className='space-y-3'>
									{project.highlights.map((h, i) => (
										<li
											key={i}
											className='flex items-start gap-2 text-sm leading-relaxed text-muted-foreground'
										>
											<span className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand' />
											{h}
										</li>
									))}
								</ul>
							</div>
						)}
					</aside>
				</div>

				{/* Footer CTA */}
				<div className='mt-16 border-t border-border pt-8'>
					<Link
						href='/projects'
						className='inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-brand'
						data-slug={slug}
					>
						<ArrowLeft className='h-4 w-4' />
						Back to all projects
					</Link>
				</div>
			</main>
		</div>
	);
}

function NarrativeBlock({
	icon,
	title,
	body,
}: {
	icon: React.ReactNode;
	title: string;
	body: string;
}) {
	return (
		<div>
			<div className='mb-4 flex items-center gap-3'>
				<span className='grid h-9 w-9 place-items-center rounded-lg bg-brand/10 text-brand'>
					{icon}
				</span>
				<h2 className='font-display text-2xl font-bold'>{title}</h2>
			</div>
			<div className='space-y-4 text-base leading-relaxed text-muted-foreground'>
				{body
					.split('\n')
					.filter(Boolean)
					.map((para, i) => (
						<p key={i}>{para}</p>
					))}
			</div>
		</div>
	);
}
