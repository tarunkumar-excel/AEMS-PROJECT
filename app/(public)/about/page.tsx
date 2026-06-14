import type { Metadata } from 'next'
import { Users, Award, BookOpen, Target, Heart, Lightbulb } from 'lucide-react'

export const metadata: Metadata = {
  title: 'About Us | AEMS Student Portal',
  description: 'Learn about Anishaw Edu Mark Sales & Services - our mission, vision, and commitment to quality computer education.',
}

const stats = [
  { value: '500+', label: 'Students Enrolled' },
  { value: '14+', label: 'Courses Offered' },
  { value: '95%', label: 'Placement Rate' },
  { value: '5+', label: 'Years Experience' },
]

const values = [
  { icon: Target, title: 'Mission', desc: 'To provide affordable, quality computer education and digital skills training that empowers students to succeed in the modern workforce.' },
  { icon: Lightbulb, title: 'Vision', desc: 'To be the leading digital skills training institute, producing industry-ready professionals who can contribute meaningfully to a technology-driven economy.' },
  { icon: Heart, title: 'Values', desc: 'Integrity, innovation, inclusion, and excellence. We believe every student deserves access to quality education regardless of background.' },
]

const team = [
  { name: 'Director', role: 'Institute Head', initials: 'A' },
  { name: 'Lead Trainer', role: 'Computer Science Faculty', initials: 'T' },
  { name: 'Sr. Faculty', role: 'Tally & Accounts', initials: 'F' },
]

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About AEMS</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Anishaw Edu Mark Sales & Services — A trusted name in computer education and digital skills training.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Our Story</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              Anishaw Edu Mark Sales & Services was founded with a singular purpose — to bridge the digital divide by providing quality, accessible, and practical computer education to students from all walks of life.
            </p>
            <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
              Starting with basic computer courses, we have grown to offer a comprehensive suite of 14+ programs spanning data analytics, digital marketing, web development, AI basics, and professional certification courses like CCC, DCA, and ADCA.
            </p>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our student-first approach, hands-on practical training, and industry-aligned curriculum have helped hundreds of students launch successful careers in the technology sector.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="text-3xl font-bold text-primary mb-1">{s.value}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission/Vision/Values */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Our Purpose</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4">
                  <v.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{v.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {team.map((m, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                {m.initials}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white">{m.name}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">Why Choose AEMS?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: 'Practical Training', desc: 'Hands-on labs and real-world projects ensure you learn by doing, not just reading.' },
              { icon: Award, title: 'Recognized Certificates', desc: 'Government-recognized certifications and course completion certificates valued by employers.' },
              { icon: Users, title: 'Expert Faculty', desc: 'Learn from industry professionals with years of real-world experience.' },
            ].map((f, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                <p className="text-white/70">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
