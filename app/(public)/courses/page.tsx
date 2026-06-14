import type { Metadata } from 'next'
import Link from 'next/link'
import { Clock, Users, Award, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Courses | AEMS Student Portal',
  description: 'Explore 14+ professional computer courses at AEMS — CCC, Tally Prime, Advanced Excel, Digital Marketing, Web Development, and more.',
}

const courses = [
  { id: 'ccc', name: 'CCC', full: 'Course on Computer Concepts', duration: '3 Months', fee: '₹3,000', students: '200+', level: 'Beginner', color: 'from-blue-500 to-blue-700', tags: ['Government Certified', 'Beginner Friendly'] },
  { id: 'tally-prime', name: 'Tally Prime with GST', full: 'Accounting & GST Software', duration: '3 Months', fee: '₹4,500', students: '150+', level: 'Beginner', color: 'from-green-500 to-green-700', tags: ['Industry Ready', 'GST Filing'] },
  { id: 'advanced-excel', name: 'Advanced Excel', full: 'Professional Spreadsheet Mastery', duration: '2 Months', fee: '₹3,500', students: '120+', level: 'Intermediate', color: 'from-emerald-500 to-emerald-700', tags: ['Data Analysis', 'Formulas & Charts'] },
  { id: 'power-bi', name: 'Power BI', full: 'Business Intelligence & Analytics', duration: '2 Months', fee: '₹5,000', students: '80+', level: 'Intermediate', color: 'from-yellow-500 to-yellow-700', tags: ['Data Visualization', 'Reports'] },
  { id: 'digital-marketing', name: 'Digital Marketing', full: 'Online Marketing Mastery', duration: '3 Months', fee: '₹6,000', students: '100+', level: 'Beginner', color: 'from-pink-500 to-pink-700', tags: ['SEO', 'Social Media', 'Google Ads'] },
  { id: 'spoken-english', name: 'Spoken English', full: 'Communication Skills', duration: '3 Months', fee: '₹2,500', students: '180+', level: 'Beginner', color: 'from-purple-500 to-purple-700', tags: ['Interview Skills', 'Personality'] },
  { id: 'computer-basics', name: 'Computer Basics', full: 'Foundation Computer Course', duration: '1 Month', fee: '₹1,500', students: '250+', level: 'Beginner', color: 'from-cyan-500 to-cyan-700', tags: ['For Beginners', 'MS Office'] },
  { id: 'dca', name: 'DCA', full: 'Diploma in Computer Applications', duration: '6 Months', fee: '₹8,000', students: '90+', level: 'Beginner', color: 'from-indigo-500 to-indigo-700', tags: ['Diploma', 'All-in-One'] },
  { id: 'adca', name: 'ADCA', full: 'Advanced Diploma in Computer Applications', duration: '12 Months', fee: '₹15,000', students: '60+', level: 'Intermediate', color: 'from-teal-500 to-teal-700', tags: ['Advanced Diploma', 'Comprehensive'] },
  { id: 'web-development', name: 'Web Development', full: 'Full Stack Web Development', duration: '6 Months', fee: '₹12,000', students: '70+', level: 'Intermediate', color: 'from-orange-500 to-orange-700', tags: ['HTML/CSS', 'JavaScript', 'React'] },
  { id: 'graphic-designing', name: 'Graphic Designing', full: 'Creative Design with Adobe', duration: '3 Months', fee: '₹6,000', students: '85+', level: 'Beginner', color: 'from-rose-500 to-rose-700', tags: ['Photoshop', 'Illustrator', 'Canva'] },
  { id: 'data-analytics', name: 'Data Analytics', full: 'Data Science & Analytics', duration: '4 Months', fee: '₹10,000', students: '55+', level: 'Advanced', color: 'from-violet-500 to-violet-700', tags: ['Python', 'Excel', 'Power BI'] },
  { id: 'ai-basics', name: 'AI Basics', full: 'Artificial Intelligence Fundamentals', duration: '2 Months', fee: '₹5,500', students: '45+', level: 'Beginner', color: 'from-sky-500 to-sky-700', tags: ['Machine Learning', 'ChatGPT', 'Tools'] },
  { id: 'programming', name: 'Programming', full: 'C, C++, Python & Java', duration: '4 Months', fee: '₹8,000', students: '65+', level: 'Intermediate', color: 'from-lime-500 to-lime-700', tags: ['Python', 'C++', 'Java'] },
]

const levelColors: Record<string, string> = {
  Beginner: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
  Intermediate: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
  Advanced: 'bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-300',
}

export default function CoursesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Courses</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            14+ professional courses designed to make you industry-ready
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { v: '14+', l: 'Courses' }, { v: '500+', l: 'Students' }, { v: '3 Months', l: 'Avg. Duration' }, { v: '95%', l: 'Job Rate' }
          ].map((s, i) => (
            <div key={i}>
              <div className="text-3xl font-bold text-primary">{s.v}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Courses Grid */}
      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <div key={course.id} className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 hover:shadow-lg transition-all group">
              <div className={`bg-gradient-to-br ${course.color} p-6 text-white`}>
                <div className="text-2xl font-bold mb-1">{course.name}</div>
                <div className="text-white/80 text-sm">{course.full}</div>
              </div>
              <div className="p-5">
                <div className="flex gap-2 flex-wrap mb-4">
                  {course.tags.map((tag, i) => (
                    <span key={i} className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mb-1"><Clock className="w-3 h-3" /> Duration</div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{course.duration}</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mb-1"><Users className="w-3 h-3" /> Students</div>
                    <div className="text-sm font-semibold text-gray-900 dark:text-white">{course.students}</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-center gap-1 text-gray-400 text-xs mb-1"><Award className="w-3 h-3" /> Level</div>
                    <div className={`text-xs font-semibold px-1.5 py-0.5 rounded-full inline-block ${levelColors[course.level]}`}>{course.level}</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-primary">{course.fee}</span>
                  <Link
                    href={`/courses/${course.id}`}
                    className="flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-2.5 transition-all"
                  >
                    View Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-secondary">
        <div className="max-w-3xl mx-auto text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-white/80 mb-8">Contact us today to enroll in your preferred course and take the first step toward a successful career.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions" className="bg-white text-secondary font-semibold px-8 py-3 rounded-xl hover:bg-white/90 transition-colors">
              Apply Now
            </Link>
            <Link href="/contact" className="border-2 border-white text-white font-semibold px-8 py-3 rounded-xl hover:bg-white/10 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
