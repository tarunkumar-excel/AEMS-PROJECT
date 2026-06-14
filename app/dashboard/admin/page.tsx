'use client'
// app/dashboard/admin/page.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users, BookOpen, Award, TrendingUp, Plus, Search, Edit2, Trash2,
  Eye, Download, Send, BarChart2, LogOut, Settings, Bell, GraduationCap,
  CheckCircle, XCircle, AlertCircle, RefreshCw, UserPlus
} from 'lucide-react'
import { toast } from 'sonner'
import { getAllStudents, deleteStudent, addStudent, updateStudent, sendNotification, getDashboardStats } from '@/services/api'
import type { Student } from '@/types'
import { COURSES } from '@/lib/utils'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell
} from 'recharts'

const COLORS = ['#0F4C81', '#F7931E', '#10B981', '#8B5CF6', '#EF4444', '#F59E0B']

const adminNavItems = [
  { label: 'Dashboard', icon: BarChart2, id: 'dashboard' },
  { label: 'Students', icon: Users, id: 'students' },
  { label: 'Notifications', icon: Bell, id: 'notifications' },
  { label: 'Reports', icon: Download, id: 'reports' },
]

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [students, setStudents] = useState<Student[]>([])
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [showAddModal, setShowAddModal] = useState(false)
  const [addForm, setAddForm] = useState({
    username: '', password: '', name: '', enrollmentNo: '',
    mobile: '', email: '', course: 'CCC', admissionDate: '', status: 'Active'
  })
  const [notifForm, setNotifForm] = useState({ title: '', message: '', type: 'general', course: 'All' })

  useEffect(() => {
    const stored = localStorage.getItem('aems_user')
    if (!stored) { window.location.href = '/auth/login'; return }
    const user = JSON.parse(stored)
    if (user.role !== 'admin') { window.location.href = '/auth/login'; return }
    fetchData()
  }, [])

  const fetchData = async () => {
    setLoading(true)
    try {
      const token = 'admin-token'
      const [studentsRes, statsRes] = await Promise.all([
        getAllStudents(token),
        getDashboardStats(token)
      ])
      if (studentsRes.success) setStudents(studentsRes.students || [])
      if (statsRes.success) setStats(statsRes.stats)
    } catch {
      // Load demo data
      setStudents([
        { username: 'student01', name: 'Rahul Kumar', enrollmentNo: 'AEMS001', mobile: '9876543210', email: 'rahul@gmail.com', course: 'CCC', admissionDate: '01-06-2026', attendance: '90%', progress: '75%', certificateLink: '', photoURL: '', status: 'Active' },
        { username: 'student02', name: 'Priya Sharma', enrollmentNo: 'AEMS002', mobile: '9876543211', email: 'priya@gmail.com', course: 'Tally Prime with GST', admissionDate: '05-05-2026', attendance: '85%', progress: '60%', certificateLink: '', photoURL: '', status: 'Active' },
        { username: 'student03', name: 'Anita Singh', enrollmentNo: 'AEMS003', mobile: '9876543212', email: 'anita@gmail.com', course: 'Digital Marketing', admissionDate: '10-04-2026', attendance: '78%', progress: '90%', certificateLink: 'https://drive.google.com/cert', photoURL: '', status: 'Active' },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('aems_user')
    document.cookie = 'aems_session=; path=/; max-age=0'
    toast.success('Logged out')
    window.location.href = '/auth/login'
  }

  const handleDelete = async (username: string) => {
    if (!confirm('Delete this student?')) return
    try {
      const res = await deleteStudent(username, 'admin-token')
      if (res.success) {
        setStudents(prev => prev.filter(s => s.username !== username))
        toast.success('Student deleted')
      }
    } catch {
      setStudents(prev => prev.filter(s => s.username !== username))
      toast.success('Student deleted (demo)')
    }
  }

  const handleAddStudent = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await addStudent(addForm as any, 'admin-token')
      if (res.success) {
        toast.success('Student added successfully!')
        setShowAddModal(false)
        fetchData()
      }
    } catch {
      // Demo: add locally
      setStudents(prev => [...prev, { ...addForm, attendance: '0%', progress: '0%', certificateLink: '', photoURL: '' } as Student])
      toast.success('Student added (demo mode)')
      setShowAddModal(false)
    }
    setAddForm({ username: '', password: '', name: '', enrollmentNo: '', mobile: '', email: '', course: 'CCC', admissionDate: '', status: 'Active' })
  }

  const handleSendNotification = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await sendNotification(notifForm, 'admin-token')
      toast.success('Notification sent!')
      setNotifForm({ title: '', message: '', type: 'general', course: 'All' })
    } catch {
      toast.success('Notification sent (demo mode)')
      setNotifForm({ title: '', message: '', type: 'general', course: 'All' })
    }
  }

  const filteredStudents = students.filter(s => {
    const q = search.toLowerCase()
    const matchSearch = !search || s.name?.toLowerCase().includes(q) || s.username?.toLowerCase().includes(q) || s.enrollmentNo?.toLowerCase().includes(q)
    const matchCourse = !selectedCourse || s.course === selectedCourse
    return matchSearch && matchCourse
  })

  // Chart data
  const courseData = Object.entries(
    students.reduce((acc: Record<string, number>, s) => {
      acc[s.course] = (acc[s.course] || 0) + 1
      return acc
    }, {})
  ).map(([name, value]) => ({ name: name.length > 15 ? name.slice(0, 12) + '...' : name, value }))

  const statusData = [
    { name: 'Active', value: students.filter(s => s.status === 'Active').length },
    { name: 'Inactive', value: students.filter(s => s.status !== 'Active').length },
  ]

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Admin Sidebar */}
      <aside className="w-56 shrink-0 bg-gray-900 dark:bg-gray-950 flex flex-col h-screen">
        <div className="p-4 border-b border-gray-800 flex items-center gap-3">
          <div className="w-9 h-9 bg-secondary-500 rounded-lg flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-white font-bold text-sm font-display">AEMS Admin</div>
            <div className="text-gray-400 text-xs">Control Panel</div>
          </div>
        </div>
        <nav className="flex-1 py-3 px-2 space-y-1">
          {adminNavItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${activeTab === item.id ? 'bg-secondary-500 text-white' : 'text-gray-400 hover:text-white hover:bg-gray-800'}`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>
        <div className="p-3 border-t border-gray-800 space-y-1">
          <button onClick={fetchData} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-gray-800 transition-colors">
            <RefreshCw className="w-4 h-4" />Refresh Data
          </button>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-red-900/20 transition-colors">
            <LogOut className="w-4 h-4" />Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-14 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center px-6 gap-4">
          <h1 className="font-display font-semibold text-gray-900 dark:text-white flex-1">
            {adminNavItems.find(i => i.id === activeTab)?.label || 'Dashboard'}
          </h1>
          <span className="text-sm text-gray-500 dark:text-gray-400">{new Date().toLocaleDateString('en-IN', { dateStyle: 'long' })}</span>
        </header>

        <main className="flex-1 overflow-y-auto p-6">
          {/* ===== DASHBOARD TAB ===== */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              {/* Stat Cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { icon: Users, label: 'Total Students', value: students.length, color: 'text-blue-600', bg: 'bg-blue-50' },
                  { icon: CheckCircle, label: 'Active Students', value: students.filter(s => s.status === 'Active').length, color: 'text-green-600', bg: 'bg-green-50' },
                  { icon: Award, label: 'Certificates', value: students.filter(s => s.certificateLink).length, color: 'text-secondary-600', bg: 'bg-secondary-50' },
                  { icon: BookOpen, label: 'Courses', value: courseData.length, color: 'text-purple-600', bg: 'bg-purple-50' },
                ].map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-700 flex items-center gap-4"
                  >
                    <div className={`w-11 h-11 ${s.bg} dark:bg-opacity-10 rounded-xl flex items-center justify-center`}>
                      <s.icon className={`w-5 h-5 ${s.color}`} />
                    </div>
                    <div>
                      <div className="text-2xl font-bold font-display text-gray-900 dark:text-white">{s.value}</div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4">Students by Course</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <BarChart data={courseData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Bar dataKey="value" fill="#0F4C81" radius={[4, 4, 0, 0]} name="Students" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-100 dark:border-gray-700">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-4">Student Status</h3>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={statusData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${name}: ${value}`}>
                        {statusData.map((_, i) => (
                          <Cell key={i} fill={i === 0 ? '#10B981' : '#EF4444'} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Students */}
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="font-display font-semibold text-gray-900 dark:text-white">Recent Students</h3>
                  <button onClick={() => setActiveTab('students')} className="text-sm text-primary-600 hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                      <tr>
                        {['Name', 'Enrollment No', 'Course', 'Attendance', 'Progress', 'Status'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                      {students.slice(0, 5).map(s => (
                        <tr key={s.username} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                          <td className="px-4 py-3 text-gray-500">{s.enrollmentNo}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs">{s.course}</td>
                          <td className="px-4 py-3"><span className="text-green-600 font-medium">{s.attendance}</span></td>
                          <td className="px-4 py-3"><span className="text-blue-600 font-medium">{s.progress}</span></td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===== STUDENTS TAB ===== */}
          {activeTab === 'students' && (
            <div className="space-y-4">
              {/* Toolbar */}
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search students..."
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      className="pl-9 pr-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 w-64"
                    />
                  </div>
                  <select
                    value={selectedCourse}
                    onChange={e => setSelectedCourse(e.target.value)}
                    className="px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="">All Courses</option>
                    {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <button
                  onClick={() => setShowAddModal(true)}
                  className="flex items-center gap-2 btn-primary text-sm py-2"
                >
                  <UserPlus className="w-4 h-4" />
                  Add Student
                </button>
              </div>

              <div className="text-sm text-gray-500 dark:text-gray-400">
                Showing {filteredStudents.length} of {students.length} students
              </div>

              {/* Students Table */}
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-800">
                      <tr>
                        {['#', 'Name', 'Enrollment', 'Course', 'Mobile', 'Attendance', 'Progress', 'Status', 'Actions'].map(h => (
                          <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50 dark:divide-gray-800">
                      {filteredStudents.map((s, i) => (
                        <tr key={s.username} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="px-4 py-3 text-gray-400">{i + 1}</td>
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900 dark:text-white">{s.name}</div>
                            <div className="text-xs text-gray-400">{s.email}</div>
                          </td>
                          <td className="px-4 py-3 text-gray-600 dark:text-gray-300 font-mono text-xs">{s.enrollmentNo}</td>
                          <td className="px-4 py-3 text-gray-500 text-xs max-w-[120px] truncate">{s.course}</td>
                          <td className="px-4 py-3 text-gray-500">{s.mobile}</td>
                          <td className="px-4 py-3"><span className="text-green-600 font-medium">{s.attendance}</span></td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div className="w-16 h-1.5 bg-gray-200 rounded-full">
                                <div className="h-full bg-primary-500 rounded-full" style={{ width: s.progress }} />
                              </div>
                              <span className="text-xs text-gray-500">{s.progress}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${s.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                              {s.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <button className="p-1.5 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors" title="View">
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button className="p-1.5 text-green-500 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors" title="Edit">
                                <Edit2 className="w-3.5 h-3.5" />
                              </button>
                              <button
                                onClick={() => handleDelete(s.username)}
                                className="p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                title="Delete"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {filteredStudents.length === 0 && (
                  <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                    <Users className="w-10 h-10 mx-auto mb-2 opacity-30" />
                    <p>No students found</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===== NOTIFICATIONS TAB ===== */}
          {activeTab === 'notifications' && (
            <div className="max-w-xl">
              <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="font-display font-semibold text-gray-900 dark:text-white mb-5 flex items-center gap-2">
                  <Send className="w-5 h-5 text-primary-500" />
                  Send Notification
                </h3>
                <form onSubmit={handleSendNotification} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title *</label>
                    <input
                      value={notifForm.title}
                      onChange={e => setNotifForm({...notifForm, title: e.target.value})}
                      required
                      placeholder="Notification title..."
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message *</label>
                    <textarea
                      value={notifForm.message}
                      onChange={e => setNotifForm({...notifForm, message: e.target.value})}
                      required
                      rows={4}
                      placeholder="Notification message..."
                      className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                      <select
                        value={notifForm.type}
                        onChange={e => setNotifForm({...notifForm, type: e.target.value})}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="general">General</option>
                        <option value="announcement">Announcement</option>
                        <option value="exam">Exam</option>
                        <option value="holiday">Holiday</option>
                        <option value="certificate">Certificate</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Target Course</label>
                      <select
                        value={notifForm.course}
                        onChange={e => setNotifForm({...notifForm, course: e.target.value})}
                        className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                      >
                        <option value="All">All Courses</option>
                        {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>
                  <button type="submit" className="w-full btn-primary flex items-center justify-center gap-2">
                    <Send className="w-4 h-4" />
                    Send Notification
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* ===== REPORTS TAB ===== */}
          {activeTab === 'reports' && (
            <div className="space-y-6">
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  { label: 'Total Students Report', desc: 'All enrolled students with details' },
                  { label: 'Course-wise Report', desc: 'Students grouped by course' },
                  { label: 'Attendance Report', desc: 'Monthly attendance summary' },
                ].map((r) => (
                  <div key={r.label} className="bg-white dark:bg-gray-900 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">{r.label}</h4>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{r.desc}</p>
                    <button
                      onClick={() => {
                        const csv = [
                          ['Username', 'Name', 'Enrollment', 'Course', 'Attendance', 'Progress', 'Status'],
                          ...students.map(s => [s.username, s.name, s.enrollmentNo, s.course, s.attendance, s.progress, s.status])
                        ].map(row => row.join(',')).join('\n')
                        const blob = new Blob([csv], { type: 'text/csv' })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement('a')
                        a.href = url
                        a.download = `aems-report-${Date.now()}.csv`
                        a.click()
                        toast.success('Report downloaded!')
                      }}
                      className="flex items-center gap-2 text-sm text-primary-600 font-semibold hover:underline"
                    >
                      <Download className="w-4 h-4" />
                      Download CSV
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Student Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-5">
              <h3 className="font-display font-bold text-gray-900 dark:text-white text-lg">Add New Student</h3>
              <button onClick={() => setShowAddModal(false)} className="text-gray-400 hover:text-gray-600 text-xl">×</button>
            </div>
            <form onSubmit={handleAddStudent} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Username *', key: 'username', placeholder: 'student01' },
                  { label: 'Password *', key: 'password', placeholder: 'Password', type: 'password' },
                  { label: 'Full Name *', key: 'name', placeholder: 'Student Name' },
                  { label: 'Enrollment No *', key: 'enrollmentNo', placeholder: 'AEMS001' },
                  { label: 'Mobile *', key: 'mobile', placeholder: '9876543210' },
                  { label: 'Email', key: 'email', placeholder: 'email@example.com', type: 'email' },
                  { label: 'Admission Date', key: 'admissionDate', placeholder: '01-06-2026' },
                ].map(f => (
                  <div key={f.key} className={f.key === 'name' || f.key === 'email' ? 'col-span-2' : ''}>
                    <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">{f.label}</label>
                    <input
                      type={f.type || 'text'}
                      value={(addForm as any)[f.key]}
                      onChange={e => setAddForm({...addForm, [f.key]: e.target.value})}
                      placeholder={f.placeholder}
                      required={f.label.includes('*')}
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                ))}
                <div className="col-span-2">
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">Course *</label>
                  <select
                    value={addForm.course}
                    onChange={e => setAddForm({...addForm, course: e.target.value})}
                    className="w-full px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800">
                  Cancel
                </button>
                <button type="submit" className="flex-1 btn-primary text-sm py-2.5">
                  Add Student
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  )
}
