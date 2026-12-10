import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import profile from '../data/profile.json';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => !data.draft)).sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
  return rss({
    title: `${profile.name} — Engineering Notes`,
    description: `Technical articles by ${profile.name} on backend engineering, software architecture, and distributed systems.`,
    site: profile.siteUrl,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}/`,
      categories: post.data.tags
    })),
    customData: '<language>en-us</language>'
  });
}
