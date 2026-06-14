import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aems-portal.vercel.app'
  const now = new Date()

  const staticRoutes = [
    '', '/about', '/courses', '/admissions', '/gallery',
    '/placement', '/certificates', '/contact',
    '/privacy-policy', '/terms-conditions', '/refund-policy',
  ]

  const courseIds = [
    'ccc', 'tally-prime', 'advanced-excel', 'power-bi',
    'digital-marketing', 'spoken-english', 'computer-basics',
    'dca', 'adca', 'web-development', 'graphic-designing',
    'data-analytics', 'ai-basics', 'programming',
  ]

  return [
    ...staticRoutes.map(route => ({
      url: `${baseUrl}${route}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: route === '' ? 1 : 0.8,
    })),
    ...courseIds.map(id => ({
      url: `${baseUrl}/courses/${id}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}
