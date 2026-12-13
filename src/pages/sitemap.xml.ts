import { site } from '../site';
import { posts, blogUpdated } from '../blog';
// lastmod: home from site.updated, blog from the newest post, each post from its own `updated`
const urls: [string, string][] = [
  ['/', site.updated],
  ['/blog/', blogUpdated()],
  ...posts.map((p) => [`/blog/${p.slug}/`, p.updated] as [string, string]),
];
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(([u, d]) => `  <url><loc>${site.url}${u}</loc><lastmod>${d}</lastmod></url>`).join('\n')}
</urlset>
`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
