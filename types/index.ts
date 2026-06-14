// types/index.ts

export interface Student {
  username: string
  name: string
  enrollmentNo: string
  mobile: string
  email: string
  course: string
  admissionDate: string
  attendance: string
  progress: string
  certificateLink: string
  photoURL: string
  status: 'Active' | 'Inactive'
  address?: string
  fatherName?: string
  dob?: string
}

export interface AuthUser {
  username: string
  name: string
  enrollmentNo: string
  course: string
  role: 'student' | 'admin'
}

export interface Notification {
  id: string
  title: string
  message: string
  type: 'announcement' | 'exam' | 'holiday' | 'certificate' | 'general'
  date: string
  isRead: boolean
}

export interface StudyMaterial {
  id: string
  title: string
  type: 'pdf' | 'excel' | 'video' | 'assignment' | 'tally' | 'powerbi'
  driveLink: string
  course: string
  uploadDate: string
  size?: string
}

export interface MockTest {
  id: string
  title: string
  course: string
  duration: number // minutes
  totalQuestions: number
  passingScore: number
  questions: Question[]
}

export interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
}

export interface TestResult {
  testId: string
  studentUsername: string
  score: number
  totalQuestions: number
  percentage: number
  passed: boolean
  date: string
  timeTaken: number
}

export interface AttendanceRecord {
  date: string
  status: 'present' | 'absent' | 'holiday'
}

export interface Course {
  id: string
  name: string
  duration: string
  eligibility: string
  fees: string
  description: string
  syllabus: string[]
  demoVideoUrl?: string
  image?: string
  category: string
}

export interface DashboardStats {
  totalStudents: number
  activeStudents: number
  totalCourses: number
  certificatesIssued: number
  averageAttendance: number
  newAdmissions: number
}

export type CourseProgress = {
  completedLessons: number
  totalLessons: number
  percentage: number
  lastAccessed?: string
}
