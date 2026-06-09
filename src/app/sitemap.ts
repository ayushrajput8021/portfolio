import type { MetadataRoute } from 'next';
import { projects as staticProjects } from './data/projects';
import { redisService } from './services/redis';
import { slugify } from './utils/slug';
import type { Project } from './components/sections/ProjectSection';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	const baseUrl = 'https://ayushrajput.in';

	// Main pages
	const mainPages: MetadataRoute.Sitemap = [
		{ url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
		{ url: `${baseUrl}/#about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${baseUrl}/#skills`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${baseUrl}/#experience`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
		{ url: `${baseUrl}/#projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
		{ url: `${baseUrl}/#contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
		{ url: `${baseUrl}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
	];

	// Prefer live data from Redis; fall back to the static seed if unavailable.
	let projects: Project[] = staticProjects;
	try {
		const live = await redisService.getAllProjects();
		if (live.length > 0) projects = live;
	} catch {
		// keep static fallback
	}

	const projectPages: MetadataRoute.Sitemap = projects
		.filter((project) => project.wantToShow && project.status === 'live')
		.map((project) => ({
			url: `${baseUrl}/projects/${project.slug ?? slugify(project.title)}`,
			lastModified: new Date(),
			changeFrequency: 'monthly' as const,
			priority: project.isFeatured ? 0.7 : 0.6,
		}));

	return [...mainPages, ...projectPages];
}
