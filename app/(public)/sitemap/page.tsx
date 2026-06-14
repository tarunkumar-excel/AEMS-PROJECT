import type { Metadata } from 'next'
import Link from 'next/link'
import { Globe, BookOpen, Info, Users, Image, Award, Phone, FileText, MapIcon } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Sitemap | AEMS Student Portal',
  description: 'Sitemap of AEMS Student Portal — find all pages and sections of Anishaw Edu Mark Sales & Services.',
}

const sections = [
  {
    icon: Globe,
    title: 'Main Pages',
    links: [
      { label: 'Home', href: '/' },
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
  {
    icon: BookOpen,
    title: 'Courses',
    links: [
      { label: 'All Courses', href: '/courses' },
      { label: 'CCC', href: '/courses/ccc' },
      { label: 'Tally Prime with GST', href: '/courses/tally-prime' },
      { label: 'Advanced Excel', href: '/courses/advanced-excel' },
      { label: 'Power BI', href: '/courses/power-bi' },
      { label: 'Digital Marketing', href: '/courses/digital-marketing' },
      { label: 'Spoken English', href: '/courses/spoken-english' },
      { label: 'Computer Basics', href: '/courses/computer-basics' },
      { label: 'DCA', href: '/courses/dca' },
      { label: 'ADCA', href: '/courses/adca' },
      { label: 'Web Development', href: '/courses/web-development' },
      { label: 'Graphic Designing', href: '/courses/graphic-designing' },
      { label: 'Data Analytics', href: '/courses/data-analytics' },
      { label: 'AI Basics', href: '/courses/ai-basics' },
      { label: 'Programming', href: '/courses/programming' },
    ],
  },
  {
    icon: Info,
    title: 'Student Info',
    links: [
      { label: 'Admissions', href: '/admissions' },
      { label: 'Placement', href: '/placement' },
      { label: 'Certificate Verification', href: '/certificates' },
      { label: 'Gallery', href: '/gallery' },
    ],
  },
  {
    icon: Users,
    title: 'Student Portal',
    links: [
      { label: 'Student Login', href: '/auth/login' },
      { label: 'Dashboard', href: '/dashboard/student' },
      { label: 'My Profile', href: '/dashboard/student/profile' },
      { label: 'Study Materials', href: '/dashboard/student/materials' },
      { label: 'Video Learning', href: '/dashboard/student/videos' },
      { label: 'Attendance', href: '/dashboard/student/attendance' },
      { label: 'Mock Tests', href: '/dashboard/student/tests' },
      { label: 'Certificate', href: '/dashboard/student/certificate' },
      { label: 'Notifications', href: '/dashboard/student/notifications' },
      { label: 'Downloads', href: '/dashboard/student/downloads' },
    ],
  },
  {
    icon: FileText,
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms-conditions' },
      { label: 'Refund Policy', href: '/refund-policy' },
      { label: 'Sitemap', href: '/sitemap' },
    ],
  },
]

export default function SitemapPage() {
  return (
    <div>
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-3">
            <MapIcon className="w-8 h-8" />
            <h1 className="text-4xl font-bold">Sitemap</h1>
          </div>
          <p className="text-white/70 mt-2">Find all pages on the AEMS Student Portal</p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <section.icon className="w-5 h-5 text-primary" />
                </div>
                <h2 className="text-lg font-bold text-gray-900 dark:text-white">{section.title}</h2>
              </div>
              <ul className="space-y-2">
                {section.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-primary transition-colors flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-300 dark:bg-gray-600 flex-shrink-0" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
