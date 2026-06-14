'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Bell, Award, Calendar, AlertCircle, Info, Megaphone, CheckCheck } from 'lucide-react'

const notificationIcons: Record<string, React.ElementType> = {
  exam: Calendar,
  certificate: Award,
  holiday: Info,
  announcement: Megaphone,
  alert: AlertCircle,
}

const notificationColors: Record<string, string> = {
  exam: 'text-blue-500 bg-blue-50 dark:bg-blue-950',
  certificate: 'text-yellow-500 bg-yellow-50 dark:bg-yellow-950',
  holiday: 'text-green-500 bg-green-50 dark:bg-green-950',
  announcement: 'text-purple-500 bg-purple-50 dark:bg-purple-950',
  alert: 'text-red-500 bg-red-50 dark:bg-red-950',
}

const sampleNotifications = [
  { id: 1, type: 'announcement', title: 'Welcome to AEMS Student Portal!', message: 'Dear students, we are happy to launch our new digital student portal. You can now access study materials, track attendance, and view your certificates all in one place.', time: '2 hours ago', read: false },
  { id: 2, type: 'exam', title: 'Mock Test Scheduled', message: 'A CCC Mock Test is scheduled for June 20, 2026 at 11:00 AM. Please ensure you are prepared. The test will consist of 50 MCQ questions.', time: '1 day ago', read: false },
  { id: 3, type: 'certificate', title: 'Certificate Update', message: 'Your CCC course certificate is being processed. It will be available for download once your final exam results are verified. Expected date: June 25, 2026.', time: '2 days ago', read: true },
  { id: 4, type: 'holiday', title: 'Holiday Notice', message: 'The institute will remain closed on June 17, 2026 (Wednesday) on account of a public holiday. Regular classes will resume on June 18, 2026.', time: '3 days ago', read: true },
  { id: 5, type: 'announcement', title: 'New Study Material Uploaded', message: 'New PDF notes and practice files for CCC Module 3 have been uploaded to the study materials section. Please download and review them before the next class.', time: '4 days ago', read: true },
  { id: 6, type: 'alert', title: 'Attendance Warning', message: 'Your attendance in the previous week was below 75%. Please ensure regular attendance to maintain eligibility for the course completion certificate.', time: '1 week ago', read: true },
]

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(sampleNotifications)
  const [filter, setFilter] = useState<'all' | 'unread'>('all')

  const unreadCount = notifications.filter(n => !n.read).length

  const markAllRead = () => setNotifications(n => n.map(x => ({ ...x, read: true })))
  const markRead = (id: number) => setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x))

  const displayed = filter === 'unread' ? notifications.filter(n => !n.read) : notifications

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Notifications</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 px-4 py-2 text-sm text-primary border border-primary/30 rounded-xl hover:bg-primary/5 transition-colors"
          >
            <CheckCheck className="w-4 h-4" />
            Mark all read
          </button>
        )}
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(['all', 'unread'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all capitalize ${
              filter === f
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
            }`}
          >
            {f} {f === 'unread' && unreadCount > 0 && `(${unreadCount})`}
          </button>
        ))}
      </div>

      {/* Notifications */}
      <div className="space-y-3">
        {displayed.map((notif, i) => {
          const Icon = notificationIcons[notif.type] || Bell
          const colorClass = notificationColors[notif.type] || 'text-gray-500 bg-gray-50'
          return (
            <motion.div
              key={notif.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => markRead(notif.id)}
              className={`bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border cursor-pointer transition-all hover:shadow-md ${
                !notif.read
                  ? 'border-primary/30 dark:border-primary/20'
                  : 'border-gray-100 dark:border-gray-800'
              }`}
            >
              <div className="flex gap-4">
                <div className={`w-10 h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className={`text-sm font-semibold leading-snug ${notif.read ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white'}`}>
                      {notif.title}
                    </h3>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {!notif.read && <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />}
                      <span className="text-xs text-gray-400 whitespace-nowrap">{notif.time}</span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-1.5 leading-relaxed">{notif.message}</p>
                  <span className={`inline-block mt-2 text-xs font-medium px-2 py-0.5 rounded-full capitalize ${colorClass}`}>
                    {notif.type}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>

      {displayed.length === 0 && (
        <div className="text-center py-20">
          <Bell className="w-12 h-12 mx-auto mb-3 text-gray-300 dark:text-gray-700" />
          <p className="text-gray-500 dark:text-gray-400">No unread notifications</p>
        </div>
      )}
    </div>
  )
}
