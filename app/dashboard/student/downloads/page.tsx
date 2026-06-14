'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Download, FileText, Table2, Database, File, Search, Filter } from 'lucide-react'

const categories = ['All', 'Notes', 'Assignments', 'Excel Files', 'Tally Data', 'Others']

const files = [
  { id: 1, name: 'CCC Module 1 - Computer Basics.pdf', type: 'pdf', size: '2.4 MB', category: 'Notes', date: '2026-06-01', url: '#', color: 'text-red-500 bg-red-50' },
  { id: 2, name: 'CCC Module 2 - MS Office.pdf', type: 'pdf', size: '3.1 MB', category: 'Notes', date: '2026-06-03', url: '#', color: 'text-red-500 bg-red-50' },
  { id: 3, name: 'CCC Module 3 - Internet & Email.pdf', type: 'pdf', size: '1.8 MB', category: 'Notes', date: '2026-06-07', url: '#', color: 'text-red-500 bg-red-50' },
  { id: 4, name: 'Assignment 1 - Basic Computer.docx', type: 'docx', size: '245 KB', category: 'Assignments', date: '2026-06-02', url: '#', color: 'text-blue-500 bg-blue-50' },
  { id: 5, name: 'Assignment 2 - MS Word Practice.docx', type: 'docx', size: '312 KB', category: 'Assignments', date: '2026-06-08', url: '#', color: 'text-blue-500 bg-blue-50' },
  { id: 6, name: 'Excel Practice Sheet - Formulas.xlsx', type: 'xlsx', size: '512 KB', category: 'Excel Files', date: '2026-06-05', url: '#', color: 'text-green-600 bg-green-50' },
  { id: 7, name: 'Excel Practice Sheet - Pivot Tables.xlsx', type: 'xlsx', size: '680 KB', category: 'Excel Files', date: '2026-06-09', url: '#', color: 'text-green-600 bg-green-50' },
  { id: 8, name: 'Tally Sample Company Data.tally', type: 'tally', size: '1.2 MB', category: 'Tally Data', date: '2026-06-04', url: '#', color: 'text-purple-500 bg-purple-50' },
  { id: 9, name: 'Power BI Practice Dataset.pbix', type: 'pbix', size: '4.5 MB', category: 'Others', date: '2026-06-10', url: '#', color: 'text-yellow-500 bg-yellow-50' },
  { id: 10, name: 'CCC Exam Syllabus 2026.pdf', type: 'pdf', size: '890 KB', category: 'Notes', date: '2026-06-01', url: '#', color: 'text-red-500 bg-red-50' },
]

const fileIcons: Record<string, React.ElementType> = {
  pdf: FileText,
  docx: File,
  xlsx: Table2,
  tally: Database,
  pbix: Database,
}

export default function DownloadsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = files.filter(f => {
    const matchCat = activeCategory === 'All' || f.category === activeCategory
    const matchSearch = f.name.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Download Center</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{files.length} files available for download</p>
      </motion.div>

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search files..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === cat
                ? 'bg-primary text-white'
                : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Total Files', value: files.length, color: 'text-primary' },
          { label: 'Notes', value: files.filter(f => f.category === 'Notes').length, color: 'text-red-500' },
          { label: 'Assignments', value: files.filter(f => f.category === 'Assignments').length, color: 'text-blue-500' },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl p-4 text-center shadow-sm border border-gray-100 dark:border-gray-800"
          >
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* File List */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
        <div className="p-4 border-b border-gray-100 dark:border-gray-800">
          <h2 className="font-semibold text-gray-900 dark:text-white">Files ({filtered.length})</h2>
        </div>
        <div className="divide-y divide-gray-100 dark:divide-gray-800">
          {filtered.map((file, i) => {
            const Icon = fileIcons[file.type] || File
            return (
              <motion.div
                key={file.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                className="flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${file.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">{file.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {file.category} • {file.size} • {file.date}
                  </p>
                </div>
                <a
                  href={file.url}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-medium hover:bg-primary/20 transition-colors flex-shrink-0"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download
                </a>
              </motion.div>
            )
          })}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <File className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No files found</p>
        </div>
      )}
    </div>
  )
}
