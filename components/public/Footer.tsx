'use client'
// components/public/Footer.tsx
import Link from 'next/link'
import { Phone, Mail, MapPin, MessageCircle, Facebook, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA Banner */}
      <div className="gradient-hero py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-display font-bold text-white mb-3">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-blue-200 mb-6 text-lg">Join 500+ students who are already learning with AEMS</p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/admissions" className="btn-secondary">
              Enroll Now
            </Link>
            <a
              href={`https://wa.me/91${process.env.NEXT_PUBLIC_WHATSAPP || '8796305235'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">AEMS</span>
              </div>
              <div>
                <div className="text-white font-display font-bold text-sm">Anishaw Edu Mark</div>
                <div className="text-gray-400 text-xs">Sales & Services</div>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4 leading-relaxed">
              A trusted computer education institute offering government-recognized and professional courses to help students build successful careers in IT and beyond.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-500 transition-colors">
                <Facebook className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center hover:opacity-80 transition-opacity">
                <Instagram className="w-4 h-4 text-white" />
              </a>
              <a href="#" className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center hover:bg-red-500 transition-colors">
                <Youtube className="w-4 h-4 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['Home', '/'],
                ['About Us', '/about'],
                ['All Courses', '/courses'],
                ['Admissions', '/admissions'],
                ['Gallery', '/gallery'],
                ['Placements', '/placement'],
                ['Certificate Verify', '/certificates'],
                ['Contact Us', '/contact'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-secondary-400 transition-colors flex items-center gap-1">
                    <span className="text-secondary-500">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Popular Courses</h3>
            <ul className="space-y-2 text-sm">
              {[
                ['CCC', '/courses/ccc'],
                ['Tally Prime with GST', '/courses/tally'],
                ['Advanced Excel', '/courses/excel'],
                ['Power BI', '/courses/powerbi'],
                ['Digital Marketing', '/courses/digital-marketing'],
                ['Web Development', '/courses/web-development'],
                ['DCA', '/courses/dca'],
                ['ADCA', '/courses/adca'],
              ].map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="hover:text-secondary-400 transition-colors flex items-center gap-1">
                    <span className="text-secondary-500">›</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-display font-semibold mb-4">Contact Us</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary-400 mt-0.5 shrink-0" />
                <span className="text-gray-400">Anishaw Edu Mark Sales & Services,<br />Your City, State - PIN</span>
              </div>
              <a href="tel:8796305235" className="flex items-center gap-3 hover:text-secondary-400 transition-colors">
                <Phone className="w-4 h-4 text-secondary-400 shrink-0" />
                <span>8796305235</span>
              </a>
              <a href="mailto:support@anishawedumark.com" className="flex items-center gap-3 hover:text-secondary-400 transition-colors">
                <Mail className="w-4 h-4 text-secondary-400 shrink-0" />
                <span>support@anishawedumark.com</span>
              </a>
              <a
                href="https://wa.me/918796305235"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-green-400 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-green-400 shrink-0" />
                <span>WhatsApp: 8796305235</span>
              </a>
            </div>

            {/* Student Login CTA */}
            <div className="mt-5">
              <Link
                href="/auth/login"
                className="inline-block w-full text-center py-2.5 rounded-lg bg-primary-500 hover:bg-primary-400 text-white text-sm font-semibold transition-colors"
              >
                Student Login
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Anishaw Edu Mark Sales & Services. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy-policy" className="hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms-conditions" className="hover:text-gray-300 transition-colors">Terms & Conditions</Link>
            <Link href="/refund-policy" className="hover:text-gray-300 transition-colors">Refund Policy</Link>
            <Link href="/sitemap" className="hover:text-gray-300 transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
