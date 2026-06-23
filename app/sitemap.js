import { site } from '@/config/site';
import { articles } from '@/config/blog';

export default function sitemap() {
  const routes = [
    '',
    '/services',
    '/how-it-works',
    '/pricing',
    '/about',
    '/blog',
    '/contact',
    '/privacy-policy',
    '/terms-of-service',
    '/academic-integrity-policy',
  ].map((path) => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));

  const blogRoutes = articles.map((a) => ({
    url: `${site.url}/blog/${a.slug}`,
    lastModified: new Date(a.date),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...routes, ...blogRoutes];
}
