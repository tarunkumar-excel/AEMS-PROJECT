import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, Phone, Mail, MapPin, Clock } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Admissions | AEMS Student Portal',
  description: 'Apply for admission at Anishaw Edu Mark Sales & Services. Simple enrollment process with flexible batches.',
}

const steps = [
  { num: '01', title: 'Choose Your Course', desc: 'Browse our 14+ courses and select the one that aligns with your career goals.' },
  { num: '02', title: 'Contact Us', desc: 'Call or WhatsApp us at 8796305235 or visit the institute to discuss your options.' },
  { num: '03', title: 'Fill the Form', desc: 'Complete the admission form with your personal and educational details.' },
  { num: '04', title: 'Pay & Confirm', desc: 'Submit the admission fee to confirm your enrollment and receive your credentials.' },
  { num: '05', title: 'Start Learning', desc: 'Access your student portal, download study materials, and begin your journey!' },
]

const docs = ['Aadhaar Card / Voter ID', 'Class 10 Mark Sheet', '2 Passport Size Photos', 'Mobile Number', 'Email Address']

export default function AdmissionsPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admissions Open</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Start your journey towards a successful career in the digital world. New batches start every month.
          </p>
        </div>
      </section>

      {/* Steps */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">How to Enroll</h2>
        <div className="space-y-4">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-5 bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="text-3xl font-bold text-primary/30 flex-shrink-0 w-12">{step.num}</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Documents & Contact */}
      <section className="py-16 px-4 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
          {/* Documents */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">Documents Required</h2>
            <div className="space-y-3">
              {docs.map((doc, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 dark:text-gray-300">{doc}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-950 rounded-xl text-sm text-green-700 dark:text-green-300">
              ✓ Simple process — no complicated paperwork. Walk in with your documents and join the same day!
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-5">Contact for Admission</h2>
            <div className="space-y-4">
              <a href="tel:8796305235" className="flex items-center gap-4 p-4 bg-primary/5 dark:bg-primary/10 rounded-xl hover:bg-primary/10 transition-colors">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Call / WhatsApp</div>
                  <div className="font-bold text-gray-900 dark:text-white">8796305235</div>
                </div>
              </a>
              <a href="mailto:support@anishawedumark.com" className="flex items-center gap-4 p-4 bg-secondary/5 dark:bg-secondary/10 rounded-xl hover:bg-secondary/10 transition-colors">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Email</div>
                  <div className="font-bold text-gray-900 dark:text-white">support@anishawedumark.com</div>
                </div>
              </a>
              <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                <div className="w-10 h-10 bg-gray-100 dark:bg-gray-600 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-gray-500" />
                </div>
                <div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Office Hours</div>
                  <div className="font-bold text-gray-900 dark:text-white">Mon–Sat, 9 AM – 6 PM</div>
                </div>
              </div>
            </div>
            <a
              href="https://wa.me/918796305235?text=I'm interested in enrolling at AEMS"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 w-full bg-green-500 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-green-600 transition-colors"
            >
              💬 WhatsApp for Admission
            </a>
          </div>
        </div>
      </section>

      {/* Fee Table */}
      <section className="py-16 px-4 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-8">Fee Structure</h2>
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-primary text-white">
                <th className="text-left py-4 px-6 font-semibold">Course</th>
                <th className="text-center py-4 px-4 font-semibold">Duration</th>
                <th className="text-right py-4 px-6 font-semibold">Fee</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Computer Basics', '1 Month', '₹1,500'],
                ['CCC', '3 Months', '₹3,000'],
                ['Spoken English', '3 Months', '₹2,500'],
                ['Advanced Excel', '2 Months', '₹3,500'],
                ['Tally Prime with GST', '3 Months', '₹4,500'],
                ['Digital Marketing', '3 Months', '₹6,000'],
                ['Graphic Designing', '3 Months', '₹6,000'],
                ['DCA', '6 Months', '₹8,000'],
                ['Programming', '4 Months', '₹8,000'],
                ['Data Analytics', '4 Months', '₹10,000'],
                ['Web Development', '6 Months', '₹12,000'],
                ['ADCA', '12 Months', '₹15,000'],
              ].map(([name, dur, fee], i) => (
                <tr key={i} className={`border-b border-gray-100 dark:border-gray-800 ${i % 2 === 0 ? '' : 'bg-gray-50 dark:bg-gray-800/50'}`}>
                  <td className="py-3 px-6 text-gray-900 dark:text-white font-medium">{name}</td>
                  <td className="py-3 px-4 text-center text-gray-500 dark:text-gray-400">{dur}</td>
                  <td className="py-3 px-6 text-right font-bold text-primary">{fee}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-4">* Fees are inclusive of study materials and exam fees. EMI available on request.</p>
      </section>
    </div>
  )
}
