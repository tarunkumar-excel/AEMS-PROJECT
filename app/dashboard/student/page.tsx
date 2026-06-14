'use client'
// app/dashboard/student/page.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  BookOpen, Award, Users, TrendingUp, Clock, Bell,
  Download, CheckCircle, PlayCircle, FileText, Target
} from 'lucide-react'
import DashboardSidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import { parsePercentage, formatDate, getProgressColor } from '@/lib/utils'
import type { Student, Notification } from '@/types'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'

// Attendance trend data (sample)
const attendanceData = [
  { month: 'Jan', attendance: 88 },
  { month: 'Feb', attendance: 92 },
  { month: 'Mar', attendance: 85 },
  { month: 'Apr', attendance: 90 },
  { month: 'May', attendance: 95 },
  { month: 'Jun', attendance: 90 },
]

function StatCard({ icon: Icon, label, value, color, bg, description }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`stat-card flex items-center gap-4 rounded-xl p-5 border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900`}
    >
      <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <div className="text-2xl font-display font-bold text-gray-900 dark:text-white">{value}</div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
        {description && <div className="text-xs text-gray-400 mt-0.5">{description}</div>}
      </div>
    </motion.div>
  )
}

export default function StudentDashboard() {
  const [student, setStudent] = useState<Student | null>(null)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem('aems_user')
    if (!stored) {
      window.location.href = '/auth/login'
      return
    }
    const user = JSON.parse(stored)
    if (user.role !== 'student') {
      window.location.href = '/auth/login'
      return
    }
    setStudent(user)

    // Sample notifications
    setNotifications([
      { id: '1', title: 'New Assignment Posted', message: 'Chapter 5 assignment has been posted. Complete by 20 June.', type: 'general', date: '12 Jun 2026', isRead: false },
      { id: '2', title: 'Exam Schedule', message: 'Monthly assessment scheduled for 25 June 2026.', type: 'exam', date: '10 Jun 2026', isRead: false },
      { id: '3', title: 'Holiday Notice', message: 'Institute will remain closed on 17 June 2026.', type: 'holiday', date: '9 Jun 2026', isRead: true },
    ])
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!student) return null

  const attendancePct = parsePercentage(student.attendance)
  const progressPct = parsePercentage(student.progress)
  const unreadCount = notifications.filter(n => !n.isRead).length

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Sidebar */}
      <DashboardSidebar userName={student.name} course={student.course} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav title="Student Dashboard" notifications={unreadCount} />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="gradient-card rounded-2xl p-6 mb-6 text-white flex items-center justify-between"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold shrink-0">
                {student.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>
              <div>
                <p className="text-blue-200 text-sm">Welcome back 👋</p>
                <h2 className="text-xl font-display font-bold">{student.name}</h2>
                <div className="flex gap-4 mt-1 text-sm text-blue-200">
                  <span>📋 {student.enrollmentNo}</span>
                  <span>📚 {student.course}</span>
                  <span>📅 {formatDate(student.admissionDate)}</span>
                </div>
              </div>
            </div>
            <div className="hidden md:flex flex-col items-end gap-1 text-sm text-blue-200">
              <span>📧 {student.email}</span>
              <span>📱 {student.mobile}</span>
              <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${student.status === 'Active' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                ● {student.status}
              </span>
            </div>
          </motion.div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <StatCard
              icon={TrendingUp}
              label="Attendance"
              value={student.attendance}
              color={attendancePct >= 75 ? 'text-green-600' : 'text-red-600'}
              bg={attendancePct >= 75 ? 'bg-green-50' : 'bg-red-50'}
              description={attendancePct >= 75 ? 'Good standing' : 'Needs improvement'}
            />
            <StatCard
              icon={Target}
              label="Course Progress"
              value={student.progress}
              color="text-blue-600"
              bg="bg-blue-50"
              description="Keep it up!"
            />
            <StatCard
              icon={CheckCircle}
              label="Assignments"
              value="12/15"
              color="text-purple-600"
              bg="bg-purple-50"
              description="3 pending"
            />
            <StatCard
              icon={Award}
              label="Certificate"
              value={student.certificateLink ? 'Earned' : 'Pending'}
              color={student.certificateLink ? 'text-secondary-600' : 'text-gray-500'}
              bg={student.certificateLink ? 'bg-secondary-50' : 'bg-gray-50'}
              description={student.certificateLink ? 'Download available' : `${100 - progressPct}% remaining`}
            />
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left column */}
            <div className="lg:col-span-2 space-y-6">
              {/* Progress Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary-500" />
                  Course Progress — {student.course}
                </h3>

                {/* Main progress */}
                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600 dark:text-gray-400">Overall Completion</span>
                    <span className="font-bold text-gray-900 dark:text-white">{student.progress}</span>
                  </div>
                  <div className="h-3 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: student.progress }}
                      transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                      className={`h-full rounded-full ${getProgressColor(progressPct)}`}
                    />
                  </div>
                </div>

                {/* Module Progress */}
                {[
                  { label: 'Fundamentals', pct: 100 },
                  { label: 'Intermediate', pct: 80 },
                  { label: 'Advanced', pct: Math.max(0, progressPct - 60) },
                  { label: 'Practical Project', pct: Math.max(0, progressPct - 80) },
                ].map((mod) => (
                  <div key={mod.label} className="mb-3">
                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
                      <span>{mod.label}</span>
                      <span>{mod.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-gray-100 dark:bg-gray-800 rounded-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mod.pct}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="h-full rounded-full bg-primary-400"
                      />
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Attendance Chart */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
              >
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-green-500" />
                  Attendance Trend
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={attendanceData}>
                    <defs>
                      <linearGradient id="attGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#0F4C81" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12 }} />
                    <Tooltip formatter={(v: number) => [`${v}%`, 'Attendance']} />
                    <Area type="monotone" dataKey="attendance" stroke="#0F4C81" fill="url(#attGrad)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Quick Links */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3"
              >
                {[
                  { icon: BookOpen, label: 'Study Material', href: '/dashboard/student/materials', color: 'bg-blue-500' },
                  { icon: PlayCircle, label: 'Video Lessons', href: '/dashboard/student/videos', color: 'bg-red-500' },
                  { icon: FileText, label: 'Mock Tests', href: '/dashboard/student/tests', color: 'bg-green-500' },
                  { icon: Download, label: 'Downloads', href: '/dashboard/student/downloads', color: 'bg-purple-500' },
                ].map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="flex flex-col items-center gap-2 p-4 bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow group"
                  >
                    <div className={`w-10 h-10 ${item.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xs font-medium text-gray-700 dark:text-gray-300 text-center">{item.label}</span>
                  </a>
                ))}
              </motion.div>
            </div>

            {/* Right Column: Notifications & Upcoming */}
            <div className="space-y-6">
              {/* Notifications */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                    <Bell className="w-4.5 h-4.5 text-secondary-500" />
                    Notifications
                  </h3>
                  {unreadCount > 0 && (
                    <span className="text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-semibold">{unreadCount} new</span>
                  )}
                </div>
                <div className="space-y-3">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-3 rounded-lg border text-sm ${!notif.isRead ? 'bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-800' : 'bg-gray-50 dark:bg-gray-800 border-transparent'}`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          notif.type === 'exam' ? 'bg-red-500' :
                          notif.type === 'holiday' ? 'bg-green-500' :
                          notif.type === 'certificate' ? 'bg-secondary-500' :
                          'bg-blue-500'
                        }`} />
                        <div>
                          <div className="font-semibold text-gray-900 dark:text-white text-xs">{notif.title}</div>
                          <div className="text-gray-600 dark:text-gray-400 text-xs mt-0.5">{notif.message}</div>
                          <div className="text-gray-400 text-xs mt-1">{notif.date}</div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <a href="/dashboard/student/notifications" className="block text-center text-xs text-primary-600 dark:text-primary-400 hover:underline mt-3">
                  View All Notifications →
                </a>
              </motion.div>

              {/* Upcoming Classes */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700"
              >
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <Clock className="w-4.5 h-4.5 text-primary-500" />
                  Upcoming Classes
                </h3>
                <div className="space-y-3">
                  {[
                    { day: 'Today', time: '4:00 PM - 6:00 PM', topic: 'Practical Session', type: 'Lab' },
                    { day: 'Tomorrow', time: '10:00 AM - 12:00 PM', topic: 'Theory Class', type: 'Theory' },
                    { day: '16 Jun', time: '4:00 PM - 6:00 PM', topic: 'Revision Class', type: 'Revision' },
                  ].map((cls, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
                      <div className="w-10 h-10 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex flex-col items-center justify-center shrink-0">
                        <div className="text-primary-600 text-xs font-bold leading-none">{cls.day.split(' ')[0]}</div>
                        {cls.day.split(' ')[1] && <div className="text-primary-400 text-xs">{cls.day.split(' ')[1]}</div>}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-gray-900 dark:text-white truncate">{cls.topic}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{cls.time}</div>
                      </div>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${
                        cls.type === 'Lab' ? 'bg-green-100 text-green-700' :
                        cls.type === 'Revision' ? 'bg-purple-100 text-purple-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>{cls.type}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Certificate Status */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-700"
              >
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-secondary-500" />
                  Certificate Status
                </h3>
                {student.certificateLink ? (
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-3 bg-secondary-50 rounded-full flex items-center justify-center">
                      <Award className="w-8 h-8 text-secondary-500" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Certificate Earned! 🎉</p>
                    <a
                      href={student.certificateLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary text-sm py-2 px-4 inline-block"
                    >
                      Download Certificate
                    </a>
                  </div>
                ) : (
                  <div>
                    <div className="flex justify-between text-xs text-gray-500 mb-1">
                      <span>Progress needed</span>
                      <span>{progressPct}/100%</span>
                    </div>
                    <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden mb-3">
                      <div
                        className="h-full bg-secondary-400 rounded-full transition-all duration-1000"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Complete your course to earn your certificate. You need {100 - progressPct}% more.
                    </p>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
