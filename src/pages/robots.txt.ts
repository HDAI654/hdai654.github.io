import profile from '../data/profile.json';

export function GET() {
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${profile.siteUrl}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
