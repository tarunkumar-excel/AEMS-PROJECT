'use client'
// app/dashboard/student/materials/page.tsx
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FileText, Download, Search, Filter, BookOpen, File, Table2, Database } from 'lucide-react'
import DashboardSidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import { getStudyMaterials } from '@/services/api'
import type { Student, StudyMaterial } from '@/types'

const TYPE_ICONS: Record<string, any> = {
  pdf: FileText,
  excel: Table2,
  assignment: BookOpen,
  tally: Database,
  powerbi: Database,
  video: File,
}

const TYPE_COLORS: Record<string, string> = {
  pdf: 'text-red-500 bg-red-50',
  excel: 'text-green-500 bg-green-50',
  assignment: 'text-blue-500 bg-blue-50',
  tally: 'text-purple-500 bg-purple-50',
  powerbi: 'text-yellow-500 bg-yellow-50',
  video: 'text-pink-500 bg-pink-50',
}

const DEMO_MATERIALS: StudyMaterial[] = [
  { id: '1', title: 'Chapter 1 - Introduction Notes', type: 'pdf', driveLink: '#', course: 'CCC', uploadDate: '01 Jun 2026', size: '2.3 MB' },
  { id: '2', title: 'Practice Excel File - Chapter 3', type: 'excel', driveLink: '#', course: 'CCC', uploadDate: '03 Jun 2026', size: '1.1 MB' },
  { id: '3', title: 'Assignment 1 - Submit by 20 Jun', type: 'assignment', driveLink: '#', course: 'CCC', uploadDate: '05 Jun 2026', size: '500 KB' },
  { id: '4', title: 'Windows Basics - Study Guide', type: 'pdf', driveLink: '#', course: 'CCC', uploadDate: '07 Jun 2026', size: '4.2 MB' },
  { id: '5', title: 'Internet & Email Practice', type: 'pdf', driveLink: '#', course: 'CCC', uploadDate: '10 Jun 2026', size: '1.8 MB' },
]

export default function MaterialsPage() {
  const [student, setStudent] = useState<Student | null>(null)
  const [materials, setMaterials] = useState<StudyMaterial[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('aems_user')
    if (!stored) { window.location.href = '/auth/login'; return }
    const user = JSON.parse(stored)
    setStudent(user)
    fetchMaterials(user.course)
  }, [])

  const fetchMaterials = async (course: string) => {
    try {
      const res = await getStudyMaterials(course)
      setMaterials(res.materials?.length ? res.materials : DEMO_MATERIALS)
    } catch {
      setMaterials(DEMO_MATERIALS)
    } finally {
      setLoading(false)
    }
  }

  const filtered = materials.filter(m => {
    const q = search.toLowerCase()
    return (
      (!search || m.title.toLowerCase().includes(q)) &&
      (!typeFilter || m.type === typeFilter)
    )
  })

  const types = [...new Set(materials.map(m => m.type))]

  if (loading || !student) return (
    <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <DashboardSidebar userName={student.name} course={student.course} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav title="Study Materials" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-5">
            {/* Header */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search materials..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={typeFilter}
                  onChange={e => setTypeFilter(e.target.value)}
                  className="px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">All Types</option>
                  {types.map(t => (
                    <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>

            <p className="text-sm text-gray-500 dark:text-gray-400">
              {filtered.length} materials found for <span className="font-medium text-primary-600 dark:text-primary-400">{student.course}</span>
            </p>

            {/* Materials List */}
            <div className="space-y-3">
              {filtered.map((mat, i) => {
                const Icon = TYPE_ICONS[mat.type] || FileText
                const colorClass = TYPE_COLORS[mat.type] || 'text-gray-500 bg-gray-50'
                return (
                  <motion.div
                    key={mat.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-700 p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
                  >
                    <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${colorClass}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-gray-900 dark:text-white truncate">{mat.title}</div>
                      <div className="flex items-center gap-3 text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                        <span className="capitalize">{mat.type}</span>
                        {mat.size && <span>• {mat.size}</span>}
                        <span>• Uploaded {mat.uploadDate}</span>
                      </div>
                    </div>
                    <a
                      href={mat.driveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-lg text-sm font-medium hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </a>
                  </motion.div>
                )
              })}
            </div>

            {filtered.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-30" />
                <p className="font-medium">No materials found</p>
                <p className="text-sm mt-1">Try adjusting your search or filter</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
