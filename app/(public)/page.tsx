'use client'
// app/(public)/page.tsx
import { motion } from 'framer-motion'
import Link from 'next/link'
import {
  BookOpen,
  Award,
  Users,
  TrendingUp,
  Clock,
  Star,
  CheckCircle,
  Phone,
  Mail,
  ArrowRight,
  Play,
  GraduationCap,
  Briefcase,
  Shield
} from 'lucide-react'
import { COURSE_DETAILS } from '@/lib/utils'

const stats = [
  { icon: Users, value: '500+', label: 'Students Enrolled', color: 'text-blue-600' },
  { icon: BookOpen, value: '14+', label: 'Courses Offered', color: 'text-orange-500' },
  { icon: Award, value: '95%', label: 'Placement Rate', color: 'text-green-600' },
  { icon: GraduationCap, value: '8+', label: 'Years Experience', color: 'text-purple-600' },
]

const features = [
  { icon: GraduationCap, title: 'Expert Faculty', description: 'Learn from industry professionals with years of real-world experience.' },
  { icon: Award, title: 'Government Certified', description: 'Courses recognized by NIELIT and other government bodies.' },
  { icon: Briefcase, title: 'Placement Support', description: '100% placement assistance with our industry network.' },
  { icon: Shield, title: 'Flexible Batches', description: 'Morning, evening, and weekend batches to fit your schedule.' },
]

const testimonials = [
  { name: 'Priya Sharma', course: 'CCC', rating: 5, text: 'AEMS helped me get government job. The faculty is excellent and training is very practical.' },
  { name: 'Rahul Kumar', course: 'Tally Prime', rating: 5, text: 'I learned Tally in just 3 months. Now working as an accountant. Thank you AEMS!' },
  { name: 'Anita Singh', course: 'Digital Marketing', rating: 5, text: 'Best digital marketing course in the city. Got placed in a good company after completing.' },
]

const announcements = [
  { text: 'New batch starting 1st July 2026 for CCC & Tally Prime courses', date: '10 Jun 2026', type: 'new' },
  { text: 'Advanced Excel workshop this Saturday - free for enrolled students', date: '8 Jun 2026', type: 'event' },
  { text: 'Result declared for May 2026 CCC examination - 98% pass rate!', date: '5 Jun 2026', type: 'result' },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* ========== HERO SECTION ========== */}
      <section className="gradient-hero relative overflow-hidden min-h-[90vh] flex items-center">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, white 1px, transparent 1px), radial-gradient(circle at 75% 75%, white 1px, transparent 1px)',
            backgroundSize: '60px 60px'
          }} />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white text-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <Star className="w-4 h-4 text-secondary-400 fill-secondary-400" />
                <span>Trusted by 500+ Students Across the Region</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-display font-bold text-white leading-tight mb-6">
                Learn, Practice,<br />
                <span className="text-secondary-400">Grow &</span><br />
                Get Certified
              </h1>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed max-w-lg">
                Anishaw Edu Mark Sales & Services — Your trusted partner for professional computer education, 
                government certifications, and career growth.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/admissions" className="btn-secondary flex items-center gap-2">
                  Enroll Now <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/courses" className="flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold py-2.5 px-6 rounded-lg border border-white/30 transition-colors">
                  <Play className="w-4 h-4" />
                  Explore Courses
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-3">
                <a href="tel:8796305235" className="flex items-center gap-2 text-white hover:text-secondary-300 transition-colors">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs text-blue-200">Call us now</div>
                    <div className="font-semibold text-sm">8796305235</div>
                  </div>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="hidden lg:block"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center"
                  >
                    <stat.icon className={`w-8 h-8 mx-auto mb-2 ${stat.color === 'text-blue-600' ? 'text-blue-300' : stat.color === 'text-orange-500' ? 'text-secondary-400' : stat.color === 'text-green-600' ? 'text-green-400' : 'text-purple-300'}`} />
                    <div className="text-3xl font-display font-bold text-white">{stat.value}</div>
                    <div className="text-blue-200 text-sm mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mobile Stats */}
      <section className="lg:hidden bg-primary-600 py-6">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center text-white">
              <div className="text-2xl font-bold font-display">{stat.value}</div>
              <div className="text-blue-200 text-xs">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ========== ANNOUNCEMENTS ========== */}
      <section className="bg-secondary-50 dark:bg-gray-800 border-b border-secondary-100 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 py-4 flex gap-4 items-start">
          <span className="shrink-0 bg-secondary-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg">
            📢 LATEST
          </span>
          <div className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            {announcements.map((ann, i) => (
              <div key={i} className="flex items-center gap-2">
                <span className="text-secondary-500 font-medium">{ann.date}:</span>
                <span>{ann.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== WHY CHOOSE US ========== */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 dark:text-white mb-3">
              Why Choose <span className="text-gradient">AEMS?</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
              We combine quality education with practical training to ensure you succeed in your career.
            </p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-6 rounded-2xl border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 mx-auto mb-4 bg-primary-50 dark:bg-primary-900/30 rounded-2xl flex items-center justify-center">
                  <f.icon className="w-7 h-7 text-primary-600 dark:text-primary-400" />
                </div>
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{f.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== POPULAR COURSES ========== */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex justify-between items-end mb-10"
          >
            <div>
              <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 dark:text-white mb-2">
                Popular <span className="text-gradient">Courses</span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400">Industry-focused courses with certification</p>
            </div>
            <Link href="/courses" className="hidden md:flex items-center gap-2 text-primary-600 font-semibold hover:gap-3 transition-all">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {COURSE_DETAILS.slice(0, 8).map((course, i) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={`/courses/${course.id}`} className="block bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
                  <div className="gradient-card h-36 flex items-center justify-center">
                    <BookOpen className="w-12 h-12 text-white/70 group-hover:text-white transition-colors" />
                  </div>
                  <div className="p-5">
                    <div className="text-xs text-secondary-500 font-semibold mb-1">{course.category}</div>
                    <h3 className="font-display font-bold text-gray-900 dark:text-white mb-1 text-sm">{course.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-3 line-clamp-2">{course.description}</p>
                    <div className="flex justify-between items-center text-xs">
                      <span className="flex items-center gap-1 text-gray-500">
                        <Clock className="w-3.5 h-3.5" />{course.duration}
                      </span>
                      <span className="font-bold text-primary-600 dark:text-primary-400">{course.fees}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 md:hidden">
            <Link href="/courses" className="btn-primary inline-flex items-center gap-2">
              View All Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-16 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-gray-900 dark:text-white mb-3">
              Student <span className="text-gradient">Success Stories</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400">What our students say about us</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6"
              >
                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-secondary-400 fill-secondary-400" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.course}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== PLACEMENT STATS ========== */}
      <section className="py-16 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-display font-bold text-white mb-3">
              Our Placement Track Record
            </h2>
            <p className="text-blue-200 mb-10">Students placed in top companies and government organizations</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '95%', label: 'Placement Rate' },
                { value: '₹15K+', label: 'Avg. Starting Salary' },
                { value: '50+', label: 'Partner Companies' },
                { value: '200+', label: 'Students Placed' },
              ].map((stat, i) => (
                <div key={i} className="text-white">
                  <div className="text-4xl font-display font-bold text-secondary-400 mb-1">{stat.value}</div>
                  <div className="text-blue-200">{stat.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link href="/placement" className="btn-secondary inline-flex items-center gap-2">
                View Placement Details <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== CONTACT SECTION ========== */}
      <section className="py-16 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">
                Ready to <span className="text-gradient">Enroll?</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Contact us today and take the first step towards your digital future. Our counselors are here to help you choose the right course.
              </p>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: 'Call / WhatsApp', value: '8796305235', href: 'tel:8796305235' },
                  { icon: Mail, label: 'Email', value: 'support@anishawedumark.com', href: 'mailto:support@anishawedumark.com' },
                ].map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-4 p-4 bg-white dark:bg-gray-900 rounded-xl hover:shadow-md transition-shadow group"
                  >
                    <div className="w-11 h-11 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center group-hover:bg-primary-500 transition-colors">
                      <contact.icon className="w-5 h-5 text-primary-600 dark:text-primary-400 group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{contact.label}</div>
                      <div className="font-semibold text-gray-900 dark:text-white text-sm">{contact.value}</div>
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Simple Google Maps embed */}
              <div className="h-64 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                <div className="text-center text-gray-500 dark:text-gray-400">
                  <MapPin className="w-10 h-10 mx-auto mb-2 text-primary-500" />
                  <p className="font-medium">Anishaw Edu Mark Sales & Services</p>
                  <p className="text-sm">Your City, State</p>
                  <a
                    href="https://maps.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-500 text-sm hover:underline mt-1 inline-block"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
              <div className="p-6">
                <Link href="/contact" className="btn-primary w-full text-center block">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

// Import MapPin used in contact section
function MapPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
