'use client'
// components/dashboard/TopNav.tsx
import { Bell, Search, Sun, Moon, Menu } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useState } from 'react'

interface TopNavProps {
  title?: string
  onMenuClick?: () => void
  notifications?: number
}

export default function TopNav({ title = 'Dashboard', onMenuClick, notifications = 0 }: TopNavProps) {
  const { theme, setTheme } = useTheme()
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800 flex items-center gap-4 px-6 sticky top-0 z-30">
      {/* Mobile menu toggle */}
      {onMenuClick && (
        <button onClick={onMenuClick} className="lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800">
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Title */}
      <h1 className="font-display font-semibold text-gray-900 dark:text-white text-lg flex-1">
        {title}
      </h1>

      {/* Search */}
      <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-lg px-3 py-2 w-64">
        <Search className="w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent text-sm text-gray-700 dark:text-gray-300 outline-none w-full placeholder-gray-400"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
          <Bell className="w-4.5 h-4.5" />
          {notifications > 0 && (
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {notifications > 9 ? '9+' : notifications}
            </span>
          )}
        </button>
      </div>
    </header>
  )
}
