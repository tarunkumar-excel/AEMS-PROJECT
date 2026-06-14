'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts'
import { Calendar, CheckCircle, XCircle, Clock, TrendingUp } from 'lucide-react'

const monthlyData = [
  { month: 'Jan', present: 22, absent: 2, total: 24 },
  { month: 'Feb', present: 18, absent: 2, total: 20 },
  { month: 'Mar', present: 25, absent: 1, total: 26 },
  { month: 'Apr', present: 20, absent: 4, total: 24 },
  { month: 'May', present: 23, absent: 1, total: 24 },
  { month: 'Jun', present: 10, absent: 0, total: 10 },
]

const attendanceLog = [
  { date: '2026-06-13', day: 'Saturday', status: 'Present' },
  { date: '2026-06-12', day: 'Friday', status: 'Present' },
  { date: '2026-06-11', day: 'Thursday', status: 'Present' },
  { date: '2026-06-10', day: 'Wednesday', status: 'Absent' },
  { date: '2026-06-09', day: 'Tuesday', status: 'Present' },
  { date: '2026-06-07', day: 'Saturday', status: 'Present' },
  { date: '2026-06-06', day: 'Friday', status: 'Present' },
  { date: '2026-06-05', day: 'Thursday', status: 'Present' },
  { date: '2026-06-04', day: 'Wednesday', status: 'Present' },
  { date: '2026-06-03', day: 'Tuesday', status: 'Absent' },
]

export default function AttendancePage() {
  const [studentData, setStudentData] = useState<{ name: string; attendance: string } | null>(null)

  useEffect(() => {
    const data = localStorage.getItem('aems-student')
    if (data) setStudentData(JSON.parse(data))
  }, [])

  const totalClasses = monthlyData.reduce((s, m) => s + m.total, 0)
  const totalPresent = monthlyData.reduce((s, m) => s + m.present, 0)
  const totalAbsent = monthlyData.reduce((s, m) => s + m.absent, 0)
  const percentage = Math.round((totalPresent / totalClasses) * 100)

  const stats = [
    { label: 'Total Classes', value: totalClasses, icon: Calendar, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950' },
    { label: 'Present', value: totalPresent, icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950' },
    { label: 'Absent', value: totalAbsent, icon: XCircle, color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-950' },
    { label: 'Attendance %', value: `${percentage}%`, icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-950' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Attendance Record</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Hello {studentData?.name || 'Student'}, here's your attendance summary
        </p>
      </motion.div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800"
          >
            <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center mb-3`}>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <div className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Attendance Progress Ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Overall Attendance</h2>
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${percentage >= 75 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
            {percentage >= 75 ? '✓ Good Standing' : '⚠ Below Minimum'}
          </span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-4 mb-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, delay: 0.4 }}
            className="h-4 rounded-full"
            style={{ background: 'linear-gradient(90deg, #0F4C81, #F7931E)' }}
          />
        </div>
        <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
          <span>{totalPresent} classes attended</span>
          <span className="font-semibold text-primary">{percentage}%</span>
        </div>
        {percentage < 75 && (
          <p className="mt-3 text-sm text-red-600 bg-red-50 dark:bg-red-950 rounded-lg p-3">
            ⚠ Your attendance is below 75%. Please attend classes regularly to maintain eligibility for the certificate.
          </p>
        )}
      </motion.div>

      {/* Monthly Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Attendance Trend</h2>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyData}>
              <defs>
                <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0F4C81" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0F4C81" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Area type="monotone" dataKey="present" stroke="#0F4C81" fill="url(#presentGrad)" name="Present" />
              <Area type="monotone" dataKey="absent" stroke="#F7931E" fill="none" strokeDasharray="4 4" name="Absent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Monthly Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Breakdown</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 text-gray-500 font-medium">Month</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Total</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Present</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">Absent</th>
                <th className="text-center py-3 px-4 text-gray-500 font-medium">%</th>
              </tr>
            </thead>
            <tbody>
              {monthlyData.map((row, i) => {
                const pct = Math.round((row.present / row.total) * 100)
                return (
                  <tr key={i} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">{row.month} 2026</td>
                    <td className="py-3 px-4 text-center text-gray-600 dark:text-gray-400">{row.total}</td>
                    <td className="py-3 px-4 text-center text-green-600 font-medium">{row.present}</td>
                    <td className="py-3 px-4 text-center text-red-500 font-medium">{row.absent}</td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${pct >= 75 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {pct}%
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Recent Log */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Attendance Log</h2>
        <div className="space-y-2">
          {attendanceLog.map((log, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 dark:border-gray-800 last:border-0">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${log.status === 'Present' ? 'bg-green-100' : 'bg-red-100'}`}>
                  {log.status === 'Present'
                    ? <CheckCircle className="w-4 h-4 text-green-600" />
                    : <XCircle className="w-4 h-4 text-red-500" />}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{log.day}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{log.date}</div>
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${log.status === 'Present' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {log.status}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
