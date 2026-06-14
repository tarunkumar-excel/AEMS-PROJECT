'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Clock, CheckCircle, Lock, Youtube, Search } from 'lucide-react'

const categories = ['All', 'CCC', 'Tally Prime', 'Excel', 'Power BI', 'Digital Marketing']

const videos = [
  { id: 1, title: 'Introduction to CCC Course', duration: '12:30', category: 'CCC', watched: true, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
  { id: 2, title: 'Computer Basics & Hardware', duration: '18:45', category: 'CCC', watched: true, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
  { id: 3, title: 'MS Office - Word Basics', duration: '22:10', category: 'CCC', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
  { id: 4, title: 'MS Excel - Introduction', duration: '25:00', category: 'CCC', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
  { id: 5, title: 'Internet & Email Basics', duration: '15:20', category: 'CCC', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: true },
  { id: 6, title: 'Tally Prime Installation & Setup', duration: '20:00', category: 'Tally Prime', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
  { id: 7, title: 'Company Creation in Tally', duration: '17:30', category: 'Tally Prime', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: true },
  { id: 8, title: 'Advanced Excel Formulas', duration: '30:15', category: 'Excel', watched: false, thumbnail: null, type: 'youtube', src: 'https://www.youtube.com/embed/dQw4w9WgXcQ', locked: false },
]

export default function VideosPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [activeVideo, setActiveVideo] = useState<typeof videos[0] | null>(null)

  const filtered = videos.filter(v => {
    const matchCat = activeCategory === 'All' || v.category === activeCategory
    const matchSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase())
    return matchCat && matchSearch
  })

  const watched = videos.filter(v => v.watched).length
  const progress = Math.round((watched / videos.length) * 100)

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Video Learning</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{watched} of {videos.length} videos watched</p>
      </motion.div>

      {/* Progress Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-gray-700 dark:text-gray-300">Course Progress</span>
          <span className="font-bold text-primary">{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, delay: 0.3 }}
            className="h-3 rounded-full"
            style={{ background: 'linear-gradient(90deg, #0F4C81, #F7931E)' }}
          />
        </div>
      </motion.div>

      {/* Video Player */}
      {activeVideo && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-black rounded-2xl overflow-hidden shadow-xl"
        >
          <div className="aspect-video w-full">
            <iframe
              src={activeVideo.src}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={activeVideo.title}
            />
          </div>
          <div className="bg-gray-900 px-6 py-4 flex items-center justify-between">
            <div>
              <h3 className="text-white font-semibold">{activeVideo.title}</h3>
              <p className="text-gray-400 text-sm">{activeVideo.category} • {activeVideo.duration}</p>
            </div>
            <button
              onClick={() => setActiveVideo(null)}
              className="text-gray-400 hover:text-white text-sm transition-colors"
            >
              ✕ Close
            </button>
          </div>
        </motion.div>
      )}

      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search videos..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat
                  ? 'bg-primary text-white'
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((video, i) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 group"
          >
            {/* Thumbnail */}
            <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative flex items-center justify-center">
              <div className="text-4xl text-primary/40">▶</div>
              {video.watched && (
                <div className="absolute top-2 right-2 bg-green-500 rounded-full p-1">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              )}
              {video.locked && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <Lock className="w-8 h-8 text-white" />
                </div>
              )}
            </div>
            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-2 mb-2">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white leading-snug">{video.title}</h3>
                <span className="flex items-center gap-1 text-xs text-gray-500 whitespace-nowrap">
                  <Clock className="w-3 h-3" />
                  {video.duration}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{video.category}</span>
                <button
                  onClick={() => !video.locked && setActiveVideo(video)}
                  disabled={video.locked}
                  className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
                    video.locked
                      ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
                      : 'bg-primary text-white hover:bg-primary/90'
                  }`}
                >
                  {video.locked ? <Lock className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {video.locked ? 'Locked' : video.watched ? 'Rewatch' : 'Watch'}
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-16 text-gray-400">
          <Youtube className="w-12 h-12 mx-auto mb-3 opacity-30" />
          <p>No videos found</p>
        </div>
      )}
    </div>
  )
}
