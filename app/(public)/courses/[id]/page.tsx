import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Clock, Users, Award, CheckCircle, BookOpen, Phone } from 'lucide-react'

const courseData: Record<string, {
  name: string; full: string; duration: string; fee: string; level: string;
  color: string; overview: string; eligibility: string;
  syllabus: string[]; highlights: string[];
}> = {
  'ccc': {
    name: 'CCC', full: 'Course on Computer Concepts', duration: '3 Months', fee: '₹3,000', level: 'Beginner',
    color: 'from-blue-500 to-blue-700',
    overview: 'CCC (Course on Computer Concepts) is a government-recognized computer literacy course designed to make students familiar with the basics of computers, internet, MS Office, and digital communications. It is recognized by NIELIT (National Institute of Electronics and Information Technology).',
    eligibility: 'Any student who has passed Class 10 (Matriculation) or equivalent. No prior computer knowledge required.',
    syllabus: ['Introduction to Computers & IT', 'Operating System (Windows)', 'MS Word - Word Processing', 'MS Excel - Spreadsheets', 'MS PowerPoint - Presentations', 'Introduction to Internet & Email', 'Digital Finance & UPI', 'Social Media & Cybersecurity Basics', 'Online Services & e-Governance'],
    highlights: ['NIELIT Recognized Certificate', 'Government Job Eligible', 'Practical Lab Sessions', 'Study Material Included', 'Mock Test Practice', 'Online Exam Guidance'],
  },
  'tally-prime': {
    name: 'Tally Prime with GST', full: 'Accounting & GST Software Mastery', duration: '3 Months', fee: '₹4,500', level: 'Beginner',
    color: 'from-green-500 to-green-700',
    overview: 'Tally Prime with GST is a comprehensive accounting course that teaches you to manage business accounts, inventory, payroll, and GST filing using Tally Prime software — the most widely used accounting software in India.',
    eligibility: 'Any student with basic computer knowledge. Suitable for commerce students, accountants, and business owners.',
    syllabus: ['Introduction to Tally Prime', 'Company Creation & Configuration', 'Ledger & Group Management', 'Inventory Management', 'Sales & Purchase Vouchers', 'GST Configuration & Returns', 'Payroll Management', 'Bank Reconciliation', 'MIS Reports & Balance Sheet', 'E-filing & TDS'],
    highlights: ['Industry-Demanded Skill', 'Live Project Practice', 'GST Return Filing', 'Job Placement Support', 'Certificate on Completion', 'Expert Faculty'],
  },
  'advanced-excel': {
    name: 'Advanced Excel', full: 'Professional Spreadsheet Mastery', duration: '2 Months', fee: '₹3,500', level: 'Intermediate',
    color: 'from-emerald-500 to-emerald-700',
    overview: 'Advanced Excel course takes you from beginner to expert level, covering formulas, pivot tables, data analysis tools, charts, macros, and automation using VBA. Essential for finance, data, and business professionals.',
    eligibility: 'Basic MS Office knowledge preferred. Suitable for working professionals and students.',
    syllabus: ['Advanced Formulas (VLOOKUP, IF, INDEX-MATCH)', 'Pivot Tables & Pivot Charts', 'Data Validation & Conditional Formatting', 'Charts & Data Visualization', 'What-If Analysis & Goal Seek', 'Power Query & Data Import', 'Macros & VBA Basics', 'Dashboard Creation', 'Financial Functions', 'Data Analysis ToolPak'],
    highlights: ['MNC-Ready Skill', 'Real Business Projects', 'Dashboard Building', 'VBA Automation', 'Certificate Included', 'Practical Focus'],
  },
  'digital-marketing': {
    name: 'Digital Marketing', full: 'Online Marketing Mastery', duration: '3 Months', fee: '₹6,000', level: 'Beginner',
    color: 'from-pink-500 to-pink-700',
    overview: 'Digital Marketing course covers everything from SEO and social media to Google Ads, email marketing, and content strategy. Learn to grow businesses online and build a successful career in the booming digital economy.',
    eligibility: 'Any student with a basic understanding of the internet. No prior marketing experience required.',
    syllabus: ['Digital Marketing Overview', 'Website Creation & WordPress', 'SEO (On-page & Off-page)', 'Google Ads & PPC', 'Social Media Marketing (FB, Insta, LinkedIn)', 'Content Marketing & Blogging', 'Email Marketing', 'YouTube Marketing', 'Analytics & Google Analytics', 'Freelancing & Career Guide'],
    highlights: ['Freelancing Ready', 'Google Certifications', 'Live Campaigns', 'Social Media Management', 'High Demand Field', 'Remote Work Skills'],
  },
  'web-development': {
    name: 'Web Development', full: 'Full Stack Web Development', duration: '6 Months', fee: '₹12,000', level: 'Intermediate',
    color: 'from-orange-500 to-orange-700',
    overview: 'Full Stack Web Development course teaches HTML, CSS, JavaScript, React, Node.js, and databases. Build real-world projects and launch your career as a web developer with industry-standard skills.',
    eligibility: 'Basic computer knowledge. Programming logic basics helpful but not required.',
    syllabus: ['HTML5 & CSS3 Basics', 'Responsive Design & Bootstrap', 'JavaScript Fundamentals', 'React.js & Component Design', 'Node.js & Express Backend', 'MongoDB & MySQL Databases', 'REST APIs', 'Git & GitHub', 'Deployment (Vercel, Netlify)', 'Final Project'],
    highlights: ['High Salary Potential', 'Build Real Projects', 'Portfolio Ready', 'GitHub Profile', 'Job-Oriented Curriculum', 'Internship Support'],
  },
}

// Fallback for other course IDs
const fallbackCourse = {
  name: 'Course', full: 'Professional Training', duration: '3 Months', fee: '₹5,000', level: 'Beginner',
  color: 'from-primary to-primary/80',
  overview: 'A professional course offered at AEMS designed to provide practical skills and industry-ready knowledge.',
  eligibility: 'Open to all students with basic education.',
  syllabus: ['Module 1 - Introduction', 'Module 2 - Core Concepts', 'Module 3 - Practical Training', 'Module 4 - Projects', 'Module 5 - Assessment'],
  highlights: ['Certified Course', 'Expert Faculty', 'Practical Training', 'Job Support', 'Study Material', 'Certificate'],
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const course = courseData[params.id] || fallbackCourse
  return {
    title: `${course.name} Course | AEMS Student Portal`,
    description: course.overview.substring(0, 160),
  }
}

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = courseData[params.id] || fallbackCourse

  return (
    <div>
      {/* Hero */}
      <section className={`bg-gradient-to-br ${course.color} text-white py-20 px-4`}>
        <div className="max-w-4xl mx-auto">
          <div className="text-white/70 text-sm mb-2">
            <Link href="/courses" className="hover:text-white">Courses</Link> / {course.name}
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">{course.name}</h1>
          <p className="text-xl text-white/80 mb-6">{course.full}</p>
          <div className="flex flex-wrap gap-4">
            {[
              { icon: Clock, v: course.duration },
              { icon: Award, v: course.level },
              { icon: Users, v: 'Open Enrollment' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-2 bg-white/20 rounded-xl px-4 py-2 text-sm">
                <item.icon className="w-4 h-4" />
                {item.v}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Overview */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Course Overview</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.overview}</p>
            </div>

            {/* Syllabus */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-primary" /> Syllabus
              </h2>
              <div className="space-y-2">
                {course.syllabus.map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-gray-700 dark:text-gray-300 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Eligibility */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Eligibility</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{course.eligibility}</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Fee Card */}
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 sticky top-24">
              <div className="text-3xl font-bold text-primary mb-1">{course.fee}</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm mb-4">Course Fee (Inclusive of all)</div>
              <div className="space-y-2 mb-6">
                {course.highlights.map((h, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
              <Link
                href="/admissions"
                className="w-full bg-primary text-white text-center py-3 rounded-xl font-semibold hover:bg-primary/90 transition-colors block"
              >
                Enroll Now
              </Link>
              <a
                href="tel:8796305235"
                className="w-full mt-3 border-2 border-primary text-primary text-center py-3 rounded-xl font-semibold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
