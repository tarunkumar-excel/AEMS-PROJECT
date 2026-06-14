import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://aems-portal.vercel.app'
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/about', '/courses', '/admissions', '/gallery', '/placement', '/certificates', '/contact'],
        disallow: ['/dashboard/', '/auth/', '/api/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
