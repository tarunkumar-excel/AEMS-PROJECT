// app/layout.tsx
import type { Metadata } from 'next'
import { ThemeProvider } from 'next-themes'
import { Toaster } from 'sonner'
import '@/styles/globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://aems.vercel.app'),
  title: {
    default: 'AEMS Student Portal | Anishaw Edu Mark Sales & Services',
    template: '%s | AEMS Student Portal',
  },
  description: 'Learn, Practice, Grow & Get Certified — Anishaw Edu Mark Sales & Services offers CCC, Tally, Excel, Power BI, Digital Marketing, Web Development and more computer courses.',
  keywords: ['AEMS', 'Anishaw Edu Mark', 'computer courses', 'CCC', 'Tally', 'digital marketing', 'web development', 'student portal'],
  authors: [{ name: 'Anishaw Edu Mark Sales & Services' }],
  creator: 'AEMS',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: process.env.NEXT_PUBLIC_SITE_URL,
    siteName: 'AEMS Student Portal',
    title: 'AEMS Student Portal | Learn, Practice, Grow & Get Certified',
    description: 'Anishaw Edu Mark Sales & Services - Professional Computer Education Institute',
    images: [{ url: '/images/og-image.png', width: 1200, height: 630, alt: 'AEMS Student Portal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AEMS Student Portal',
    description: 'Learn, Practice, Grow & Get Certified',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'EducationalOrganization',
              name: 'Anishaw Edu Mark Sales & Services',
              alternateName: 'AEMS',
              url: process.env.NEXT_PUBLIC_SITE_URL,
              telephone: '+918796305235',
              email: 'support@anishawedumark.com',
              description: 'Professional computer education institute offering CCC, Tally, Excel, Power BI, and more.',
            }),
          }}
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster richColors position="top-right" />
        </ThemeProvider>
      </body>
    </html>
  )
}
