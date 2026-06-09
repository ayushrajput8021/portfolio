'use client';

import { ArrowUpRight, Github } from 'lucide-react';
import { analyticsService } from '@/app/services/analytics';

export default function ProjectActions({
	title,
	url,
	githubUrl,
	status,
}: {
	title: string;
	url?: string;
	githubUrl?: string;
	status?: string;
}) {
	const track = (linkType: 'visit' | 'github') =>
		analyticsService.trackProjectLinkClick(title, linkType);

	const showLive = url && status !== 'building';

	return (
		<div className='flex flex-wrap gap-3'>
			{showLive && (
				<a
					href={url}
					target='_blank'
					rel='noopener noreferrer'
					onClick={() => track('visit')}
					className='inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-secondary px-6 py-3 font-semibold text-brand-foreground shadow-lg shadow-brand/25 transition-all hover:shadow-xl hover:shadow-brand/40 hover:brightness-110'
				>
					Visit live site
					<ArrowUpRight className='h-4 w-4' />
				</a>
			)}
			{githubUrl && githubUrl !== '#' && (
				<a
					href={githubUrl}
					target='_blank'
					rel='noopener noreferrer'
					onClick={() => track('github')}
					className='inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold transition-all hover:border-brand/60 hover:text-brand'
				>
					<Github className='h-4 w-4' />
					View source
				</a>
			)}
		</div>
	);
}
