import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/config/site-config';
import { projects as staticProjects } from './data/projects';
import { redisService } from './services/redis';
import { slugify } from './utils/slug';
import type { Project } from './components/sections/ProjectSection';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
	// Main pages
	const mainPages: MetadataRoute.Sitemap = [
		{ url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
		{ url: `${BASE_URL}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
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
			url: `${BASE_URL}/projects/${project.slug ?? slugify(project.title)}`,
			lastModified: new Date(),
			changeFrequency: 'monthly' as const,
			priority: project.isFeatured ? 0.7 : 0.6,
		}));

	return [...mainPages, ...projectPages];
}
