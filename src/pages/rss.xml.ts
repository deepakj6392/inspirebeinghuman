import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';
import { SITE } from '../site.config';

export async function GET(context: APIContext) {
  const reflections = await getCollection('reflections');
  const blogs = await getCollection('blogs');

  const items = [
    ...blogs.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: ['Blog', post.data.category, ...post.data.tags],
      link: `/blogs/${post.id}/`,
    })),
    ...reflections.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      categories: ['Reflection', post.data.category, ...post.data.tags],
      link: `/reflections/${post.id}/`,
    })),
  ].sort((a, b) => b.pubDate.valueOf() - a.pubDate.valueOf());

  return rss({
    title: `${SITE.name} — Blogs & Reflections`,
    description: SITE.description,
    site: context.site ?? SITE.url,
    items,
    customData: `<language>en-us</language>`,
  });
}
