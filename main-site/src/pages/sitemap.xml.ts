import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const staticRoutes = ['/', '/about/', '/resume/', '/thoughts/'];

const xmlEscape = (value: string) =>
	value
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
	if (!site) {
		return new Response('Site URL is not configured.', { status: 500 });
	}

	const posts = await getCollection('thoughts');
	const urls = [
		...staticRoutes.map((path) => ({
			loc: new URL(path, site).toString(),
			lastmod: undefined as string | undefined,
		})),
		...posts.map((post) => ({
			loc: new URL(`/thoughts/${post.slug}/`, site).toString(),
			lastmod: (post.data.updatedDate ?? post.data.pubDate).toISOString(),
		})),
	];

	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
	.map(
		(item) => `  <url>
    <loc>${xmlEscape(item.loc)}</loc>
${item.lastmod ? `    <lastmod>${item.lastmod}</lastmod>
` : ''}  </url>`
	)
	.join('\n')}
</urlset>`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
