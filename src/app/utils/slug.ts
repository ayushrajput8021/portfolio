/**
 * Canonical project slug. Used by the home grid, the /projects index,
 * the /projects/[slug] case-study route and the sitemap so every link
 * resolves to the same URL.
 */
export function slugify(title: string): string {
	return title
		.toLowerCase()
		.trim()
		.replace(/[^\w\s-]/g, '')
		.replace(/\s+/g, '-')
		.replace(/-+/g, '-');
}
