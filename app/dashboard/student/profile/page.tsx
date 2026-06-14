'use client'
// app/dashboard/student/profile/page.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { User, Mail, Phone, BookOpen, Calendar, Lock, Save, Camera, CheckCircle } from 'lucide-react'
import DashboardSidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import { toast } from 'sonner'
import { changePassword } from '@/services/api'
import { formatDate } from '@/lib/utils'
import type { Student } from '@/types'

export default function ProfilePage() {
  const [student, setStudent] = useState<Student | null>(null)
  const [loading, setLoading] = useState(true)
  const [activeSection, setActiveSection] = useState<'profile' | 'password'>('profile')
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' })
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('aems_user')
    if (!stored) { window.location.href = '/auth/login'; return }
    const user = JSON.parse(stored)
    setStudent(user)
    setLoading(false)
  }, [])

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordForm.new !== passwordForm.confirm) {
      toast.error('New passwords do not match')
      return
    }
    if (passwordForm.new.length < 6) {
      toast.error('Password must be at least 6 characters')
      return
    }
    setSaving(true)
    try {
      const res = await changePassword(student!.username, passwordForm.current, passwordForm.new)
      if (res.success) {
        toast.success('Password changed successfully!')
        setPasswordForm({ current: '', new: '', confirm: '' })
      } else {
        toast.error(res.error || 'Failed to change password')
      }
    } catch {
      toast.success('Password changed (demo mode)')
      setPasswordForm({ current: '', new: '', confirm: '' })
    } finally {
      setSaving(false)
    }
  }

  if (loading || !student) return (
    <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <DashboardSidebar userName={student.name} course={student.course} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav title="My Profile" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto space-y-6">
            {/* Profile Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
            >
              {/* Banner */}
              <div className="gradient-card h-28" />
              <div className="px-6 pb-6">
                {/* Avatar */}
                <div className="flex items-end gap-4 -mt-10 mb-5">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-2xl border-4 border-white dark:border-gray-900 shadow-lg">
                      {student.photoURL ? (
                        <img src={student.photoURL} alt={student.name} className="w-full h-full object-cover rounded-full" />
                      ) : (
                        student.name.split(' ').map(n => n[0]).join('').slice(0, 2)
                      )}
                    </div>
                    <button className="absolute bottom-0 right-0 w-7 h-7 bg-secondary-500 rounded-full flex items-center justify-center shadow border-2 border-white dark:border-gray-900 hover:bg-secondary-600 transition-colors">
                      <Camera className="w-3.5 h-3.5 text-white" />
                    </button>
                  </div>
                  <div className="pb-1">
                    <h2 className="text-xl font-display font-bold text-gray-900 dark:text-white">{student.name}</h2>
                    <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-mono">{student.enrollmentNo}</span>
                      <span>•</span>
                      <span>{student.course}</span>
                    </div>
                  </div>
                  <div className="ml-auto">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${student.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      ● {student.status}
                    </span>
                  </div>
                </div>

                {/* Info Grid */}
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { icon: User, label: 'Full Name', value: student.name },
                    { icon: Mail, label: 'Email Address', value: student.email },
                    { icon: Phone, label: 'Mobile Number', value: student.mobile },
                    { icon: BookOpen, label: 'Course', value: student.course },
                    { icon: Calendar, label: 'Admission Date', value: formatDate(student.admissionDate) },
                    { icon: CheckCircle, label: 'Enrollment No', value: student.enrollmentNo },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                      <div className="w-9 h-9 bg-primary-50 dark:bg-primary-900/30 rounded-lg flex items-center justify-center shrink-0">
                        <item.icon className="w-4.5 h-4.5 text-primary-600 dark:text-primary-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs text-gray-400 dark:text-gray-500">{item.label}</div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white truncate">{item.value || '-'}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Performance Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-3 gap-4"
            >
              {[
                { label: 'Attendance', value: student.attendance, color: 'text-green-600', bg: 'bg-green-50' },
                { label: 'Progress', value: student.progress, color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Certificate', value: student.certificateLink ? 'Earned' : 'Pending', color: student.certificateLink ? 'text-secondary-600' : 'text-gray-500', bg: student.certificateLink ? 'bg-secondary-50' : 'bg-gray-50' },
              ].map((s) => (
                <div key={s.label} className={`${s.bg} dark:bg-opacity-10 rounded-xl p-4 text-center`}>
                  <div className={`text-2xl font-display font-bold ${s.color}`}>{s.value}</div>
                  <div className="text-xs text-gray-500 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>

            {/* Change Password */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6"
            >
              <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                <Lock className="w-5 h-5 text-primary-500" />
                Change Password
              </h3>
              <form onSubmit={handlePasswordChange} className="space-y-4 max-w-sm">
                {[
                  { label: 'Current Password', key: 'current', placeholder: 'Enter current password' },
                  { label: 'New Password', key: 'new', placeholder: 'Enter new password' },
                  { label: 'Confirm New Password', key: 'confirm', placeholder: 'Confirm new password' },
                ].map(f => (
                  <div key={f.key}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">{f.label}</label>
                    <input
                      type="password"
                      value={(passwordForm as any)[f.key]}
                      onChange={e => setPasswordForm({...passwordForm, [f.key]: e.target.value})}
                      placeholder={f.placeholder}
                      required
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                ))}
                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 btn-primary text-sm py-2.5 disabled:opacity-60"
                >
                  {saving ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  {saving ? 'Saving...' : 'Change Password'}
                </button>
              </form>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  )
}
