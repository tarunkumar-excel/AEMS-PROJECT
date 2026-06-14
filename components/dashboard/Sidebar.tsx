'use client'
// components/dashboard/Sidebar.tsx
import { useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, User, BookOpen, FileText, Video, ClipboardList,
  Bell, Award, LogOut, ChevronLeft, Menu, Download, BarChart2, GraduationCap
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { toast } from 'sonner'

const studentNavItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/student' },
  { icon: User, label: 'My Profile', href: '/dashboard/student/profile' },
  { icon: BookOpen, label: 'Study Material', href: '/dashboard/student/materials' },
  { icon: Video, label: 'Video Lessons', href: '/dashboard/student/videos' },
  { icon: ClipboardList, label: 'Attendance', href: '/dashboard/student/attendance' },
  { icon: FileText, label: 'Mock Tests', href: '/dashboard/student/tests' },
  { icon: Award, label: 'Certificate', href: '/dashboard/student/certificate' },
  { icon: Bell, label: 'Notifications', href: '/dashboard/student/notifications' },
  { icon: Download, label: 'Downloads', href: '/dashboard/student/downloads' },
]

export default function DashboardSidebar({ userName = 'Student', course = '' }: { userName?: string, course?: string }) {
  const pathname = usePathname()
  const router = useRouter()
  const [collapsed, setCollapsed] = useState(false)

  const handleLogout = () => {
    document.cookie = 'aems_session=; path=/; max-age=0'
    localStorage.removeItem('aems_user')
    toast.success('Logged out successfully')
    router.push('/auth/login')
  }

  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 70 : 256 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="relative flex-shrink-0 h-screen bg-gray-900 dark:bg-gray-950 flex flex-col z-40"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-4 border-b border-gray-800">
        <div className="w-9 h-9 shrink-0 bg-primary-500 rounded-lg flex items-center justify-center">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="overflow-hidden"
            >
              <div className="font-display font-bold text-white text-sm leading-tight">AEMS Portal</div>
              <div className="text-gray-400 text-xs">{course || 'Student'}</div>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 transition-colors"
        >
          {collapsed ? <Menu className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Student Info */}
      {!collapsed && (
        <div className="px-4 py-4 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-primary-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              {userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
            </div>
            <div className="overflow-hidden">
              <div className="text-white text-sm font-semibold truncate">{userName}</div>
              <div className="text-gray-400 text-xs">Student</div>
            </div>
          </div>
        </div>
      )}

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto py-3 space-y-1 px-2">
        {studentNavItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group',
                isActive
                  ? 'bg-primary-500 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800'
              )}
            >
              <item.icon className="w-4.5 h-4.5 shrink-0" />
              <AnimatePresence>
                {!collapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="whitespace-nowrap overflow-hidden"
                  >
                    {item.label}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 border-t border-gray-800">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-400 hover:text-red-400 hover:bg-red-900/20 transition-all w-full"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  )
}
