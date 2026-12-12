// The sitemap. lastmod is the build date, so every deploy invites a recrawl.
import site from '../data/site.json' with { type: 'json' };

export function GET() {
  const today = new Date().toISOString().slice(0, 10);
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${site.url}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`;
  return new Response(body, { headers: { 'content-type': 'application/xml' } });
}
