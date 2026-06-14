// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function parsePercentage(str: string): number {
  if (!str) return 0
  return parseInt(str.replace('%', '')) || 0
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '-'
  try {
    const parts = dateStr.split('-')
    if (parts.length === 3) {
      const [d, m, y] = parts
      return new Date(`${y}-${m}-${d}`).toLocaleDateString('en-IN', {
        day: 'numeric', month: 'long', year: 'numeric'
      })
    }
    return dateStr
  } catch {
    return dateStr
  }
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)
}

export function getAttendanceColor(percentage: number): string {
  if (percentage >= 75) return 'text-green-600'
  if (percentage >= 50) return 'text-yellow-600'
  return 'text-red-600'
}

export function getProgressColor(percentage: number): string {
  if (percentage >= 80) return 'bg-green-500'
  if (percentage >= 50) return 'bg-blue-500'
  if (percentage >= 25) return 'bg-yellow-500'
  return 'bg-red-500'
}

export const COURSES = [
  'CCC',
  'Tally Prime with GST',
  'Advanced Excel',
  'Power BI',
  'Digital Marketing',
  'Spoken English',
  'Computer Basics',
  'DCA',
  'ADCA',
  'Web Development',
  'Graphic Designing',
  'Data Analytics',
  'Artificial Intelligence Basics',
  'Programming Courses',
]

export const COURSE_DETAILS = [
  {
    id: 'ccc',
    name: 'CCC',
    fullName: 'Course on Computer Concepts',
    duration: '80 Hours (3 Months)',
    eligibility: '10th Pass or Above',
    fees: '₹2,500',
    description: 'Government-recognized computer literacy course covering essential computing skills for employment and daily digital tasks.',
    category: 'Government Certification',
    syllabus: ['Introduction to Computers', 'Windows OS', 'MS Office Suite', 'Internet & Email', 'Cyber Security Basics', 'LibreOffice'],
    image: '/images/courses/ccc.jpg',
  },
  {
    id: 'tally',
    name: 'Tally Prime with GST',
    fullName: 'Tally Prime with GST Accounting',
    duration: '3 Months',
    eligibility: '10th Pass, Basic Commerce Knowledge',
    fees: '₹4,000',
    description: 'Complete accounting software training with GST filing, inventory management, and financial reporting for business use.',
    category: 'Accounting & Finance',
    syllabus: ['Tally Prime Basics', 'Accounting Fundamentals', 'GST Configuration', 'Inventory Management', 'Payroll', 'Banking & MIS Reports'],
    image: '/images/courses/tally.jpg',
  },
  {
    id: 'excel',
    name: 'Advanced Excel',
    fullName: 'Advanced Microsoft Excel',
    duration: '2 Months',
    eligibility: 'Basic Computer Knowledge',
    fees: '₹3,000',
    description: 'Master Excel with advanced formulas, pivot tables, data analysis, charts, macros and VBA for professional data work.',
    category: 'Office Productivity',
    syllabus: ['Advanced Formulas', 'Pivot Tables', 'Data Validation', 'Charts & Dashboards', 'Macros & VBA', 'Power Query'],
    image: '/images/courses/excel.jpg',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    fullName: 'Microsoft Power BI - Data Analytics',
    duration: '2 Months',
    eligibility: 'Basic Excel Knowledge',
    fees: '₹5,000',
    description: 'Create interactive business intelligence dashboards and reports using Microsoft Power BI for data-driven decisions.',
    category: 'Data Analytics',
    syllabus: ['Power BI Desktop', 'Data Connections', 'DAX Formulas', 'Interactive Dashboards', 'Power Query', 'Publishing & Sharing'],
    image: '/images/courses/powerbi.jpg',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    fullName: 'Digital Marketing Professional',
    duration: '3 Months',
    eligibility: '12th Pass, Basic Internet Knowledge',
    fees: '₹6,000',
    description: 'Comprehensive digital marketing training covering SEO, social media, Google Ads, email marketing and analytics.',
    category: 'Marketing',
    syllabus: ['SEO & SEM', 'Social Media Marketing', 'Google Ads', 'Email Marketing', 'Content Marketing', 'Analytics & Reporting'],
    image: '/images/courses/digital-marketing.jpg',
  },
  {
    id: 'web-development',
    name: 'Web Development',
    fullName: 'Full Stack Web Development',
    duration: '6 Months',
    eligibility: '12th Pass, Basic Computer Knowledge',
    fees: '₹12,000',
    description: 'Learn HTML, CSS, JavaScript, React and Node.js to build modern, responsive websites and web applications.',
    category: 'Programming',
    syllabus: ['HTML5 & CSS3', 'JavaScript ES6+', 'React.js', 'Node.js & Express', 'Database (MySQL/MongoDB)', 'Deployment'],
    image: '/images/courses/web-dev.jpg',
  },
  {
    id: 'dca',
    name: 'DCA',
    fullName: 'Diploma in Computer Applications',
    duration: '6 Months',
    eligibility: '10th Pass',
    fees: '₹5,000',
    description: 'Diploma course covering computer fundamentals, MS Office, internet applications and basic programming.',
    category: 'Diploma',
    syllabus: ['Computer Fundamentals', 'MS Office', 'Internet & Email', 'Basic Programming', 'Tally Basics', 'Spoken English'],
    image: '/images/courses/dca.jpg',
  },
  {
    id: 'adca',
    name: 'ADCA',
    fullName: 'Advanced Diploma in Computer Applications',
    duration: '1 Year',
    eligibility: '12th Pass',
    fees: '₹8,000',
    description: 'Advanced diploma with comprehensive computer education including programming, design, and professional software tools.',
    category: 'Diploma',
    syllabus: ['Advanced MS Office', 'Tally Prime with GST', 'Web Design', 'Graphic Designing', 'Python Programming', 'Project Work'],
    image: '/images/courses/adca.jpg',
  },
]
