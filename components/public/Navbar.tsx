'use client'
// components/public/Navbar.tsx
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Phone, Mail, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  {
    label: 'Courses', href: '/courses',
    children: [
      { label: 'CCC', href: '/courses/ccc' },
      { label: 'Tally Prime with GST', href: '/courses/tally' },
      { label: 'Advanced Excel', href: '/courses/excel' },
      { label: 'Power BI', href: '/courses/powerbi' },
      { label: 'Digital Marketing', href: '/courses/digital-marketing' },
      { label: 'Web Development', href: '/courses/web-development' },
      { label: 'DCA / ADCA', href: '/courses/dca' },
      { label: 'All Courses', href: '/courses' },
    ]
  },
  { label: 'Admissions', href: '/admissions' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Placement', href: '/placement' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const pathname = usePathname()

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-600 text-white text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="font-medium">Welcome to Anishaw Edu Mark Sales & Services</span>
          <div className="flex items-center gap-6">
            <a href="tel:8796305235" className="flex items-center gap-1.5 hover:text-secondary-300 transition-colors">
              <Phone className="w-3 h-3" />
              <span>8796305235</span>
            </a>
            <a href="mailto:support@anishawedumark.com" className="flex items-center gap-1.5 hover:text-secondary-300 transition-colors">
              <Mail className="w-3 h-3" />
              <span>support@anishawedumark.com</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-display font-bold text-sm">AEMS</span>
              </div>
              <div className="hidden sm:block">
                <div className="font-display font-bold text-primary-600 dark:text-primary-400 text-sm leading-tight">
                  Anishaw Edu Mark
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Sales & Services</div>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  {link.children ? (
                    <button
                      className={cn(
                        'flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                        pathname.startsWith(link.href)
                          ? 'text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-900/20'
                          : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-primary-50 dark:hover:text-primary-400'
                      )}
                    >
                      {link.label}
                      <ChevronDown className="w-3.5 h-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        'flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors',
                        pathname === link.href
                          ? 'text-primary-600 bg-primary-50 dark:text-primary-400 dark:bg-primary-900/20'
                          : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-primary-50 dark:hover:text-primary-400'
                      )}
                    >
                      {link.label}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {link.children && (
                    <div className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                      <div className="py-2">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                href="/auth/login"
                className="px-4 py-2 text-sm font-semibold text-primary-600 border-2 border-primary-500 rounded-lg hover:bg-primary-50 transition-colors"
              >
                Student Login
              </Link>
              <Link
                href="/admissions"
                className="btn-secondary text-sm py-2 px-4"
              >
                Enroll Now
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-900 pb-4">
            <div className="px-4 pt-2 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  <Link
                    href={link.href}
                    className={cn(
                      'block px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                      pathname === link.href
                        ? 'text-primary-600 bg-primary-50'
                        : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 hover:bg-primary-50'
                    )}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                  {link.children && (
                    <div className="ml-4 mt-1 space-y-1">
                      {link.children.slice(0, -1).map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-3 py-1.5 text-xs text-gray-600 dark:text-gray-400 hover:text-primary-600 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="pt-3 flex flex-col gap-2">
                <Link href="/auth/login" className="text-center px-4 py-2 text-sm font-semibold text-primary-600 border-2 border-primary-500 rounded-lg" onClick={() => setMobileOpen(false)}>
                  Student Login
                </Link>
                <Link href="/admissions" className="btn-secondary text-center text-sm py-2" onClick={() => setMobileOpen(false)}>
                  Enroll Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
