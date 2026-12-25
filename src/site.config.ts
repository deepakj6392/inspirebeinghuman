export const SITE = {
  name: 'Inspirebeinghuman',
  domain: 'inspirebeinghuman.vercel.app',
  url: 'https://inspirebeinghuman.vercel.app',
  tagline: 'Beyond beliefs. Beyond conditioning.',
  description:
    'Beyond beliefs. Beyond conditioning. Discover the beauty of being human. Explore consciousness, awareness, and life — a journey within.',
  motto: 'Think • Feel • Grow',
  pillars: ['Consciousness', 'Awareness', 'Life'],
  ogImage: '/images/banner.jpeg',
  logo: '/images/logo.jpeg',
  locale: 'en_US',
  author: 'Inspirebeinghuman',
  email: 'inspirebeinghuman@gmail.com',
  social: {
    instagram: 'https://instagram.com/inspirebeinghuman',
    youtube: 'https://youtube.com/@inspirebeinghuman',
    x: 'https://x.com/inspirebeinghuman',
  },
} as const;

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/reflections', label: 'Reflections' },
  { href: '/philosophy', label: 'Philosophy' },
  { href: '/about', label: 'About' },
] as const;

export function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / wordsPerMinute));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
