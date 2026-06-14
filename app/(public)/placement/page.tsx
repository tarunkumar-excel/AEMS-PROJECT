import type { Metadata } from 'next'
import Link from 'next/link'
import { TrendingUp, Award, Users, Briefcase } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Placement | AEMS Student Portal',
  description: 'AEMS placement records — 95% placement rate with top companies. Our students work in leading organizations across India.',
}

const stats = [
  { icon: Users, value: '500+', label: 'Students Placed', color: 'text-blue-500 bg-blue-50 dark:bg-blue-950' },
  { icon: TrendingUp, value: '95%', label: 'Placement Rate', color: 'text-green-500 bg-green-50 dark:bg-green-950' },
  { icon: Briefcase, value: '50+', label: 'Partner Companies', color: 'text-purple-500 bg-purple-50 dark:bg-purple-950' },
  { icon: Award, value: '₹2.5L+', label: 'Avg. Starting Package', color: 'text-orange-500 bg-orange-50 dark:bg-orange-950' },
]

const courses = ['CCC', 'Tally Prime', 'Advanced Excel', 'Digital Marketing', 'Web Development', 'Data Analytics']
const roles = ['Accounts Executive', 'Data Entry Operator', 'Digital Marketing Executive', 'Web Developer', 'Excel Analyst', 'Computer Teacher', 'Office Administrator', 'Social Media Manager', 'Graphic Designer', 'Business Analyst']

const successStories = [
  { name: 'Priya Sharma', course: 'Digital Marketing', company: 'Marketing Agency', salary: '₹18,000/month', initial: 'P' },
  { name: 'Rahul Kumar', course: 'Tally Prime', company: 'CA Firm', salary: '₹15,000/month', initial: 'R' },
  { name: 'Sunita Devi', course: 'CCC', company: 'Govt. Office', salary: '₹20,000/month', initial: 'S' },
]

export default function PlacementPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Placement Record</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Our students are working at leading companies across India. Here's proof that AEMS courses work.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((s, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 text-center shadow-sm border border-gray-100 dark:border-gray-800">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 ${s.color}`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{s.value}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Job Roles */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Popular Job Roles</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {roles.map((role, i) => (
              <span key={i} className="px-4 py-2 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 text-sm font-medium">
                {role}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">Student Success Stories</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {successStories.map((s, i) => (
            <div key={i} className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 text-center">
              <div className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white text-xl font-bold mx-auto mb-4">{s.initial}</div>
              <h3 className="font-bold text-gray-900 dark:text-white">{s.name}</h3>
              <p className="text-sm text-primary font-medium mt-1">{s.course}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.company}</p>
              <div className="mt-3 bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-300 text-sm font-semibold py-1.5 px-4 rounded-full inline-block">
                {s.salary}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-secondary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Be Our Next Success Story</h2>
          <p className="text-white/80 mb-8">Join AEMS today and take the first step towards your dream career.</p>
          <Link href="/admissions" className="bg-white text-secondary font-bold px-8 py-4 rounded-2xl hover:bg-white/90 transition-colors inline-block">
            Apply for Admission
          </Link>
        </div>
      </section>
    </div>
  )
}
