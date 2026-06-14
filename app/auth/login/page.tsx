'use client'
// app/auth/login/page.tsx
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, User, AlertCircle, Phone, Mail, GraduationCap } from 'lucide-react'
import { toast } from 'sonner'
import { loginStudent, adminLogin } from '@/services/api'

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [isAdmin, setIsAdmin] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter both username and password.')
      return
    }
    setLoading(true)
    try {
      const res = isAdmin
        ? await adminLogin(form.username, form.password)
        : await loginStudent(form.username, form.password)

      if (res.success) {
        // Store session
        const sessionData = isAdmin
          ? { username: form.username, name: 'Admin', role: 'admin', token: res.token }
          : { ...res.student, role: 'student' }
        
        document.cookie = `aems_session=${JSON.stringify(sessionData)}; path=/; max-age=86400`
        localStorage.setItem('aems_user', JSON.stringify(sessionData))
        
        toast.success(isAdmin ? 'Admin login successful!' : `Welcome back, ${res.student?.name}!`)
        
        setTimeout(() => {
          router.push(isAdmin ? '/dashboard/admin' : '/dashboard/student')
        }, 500)
      } else {
        setError(res.error || 'Login failed. Please try again.')
      }
    } catch (err) {
      setError('Connection error. Please check your internet connection.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden opacity-20">
        <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-secondary-400 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-blue-400 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo & Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <Link href="/" className="inline-flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <GraduationCap className="w-7 h-7 text-primary-600" />
            </div>
          </Link>
          <h1 className="text-2xl font-display font-bold text-white">AEMS Student Portal</h1>
          <p className="text-blue-200 text-sm mt-1">Anishaw Edu Mark Sales & Services</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl p-8"
        >
          {/* Tab: Student / Admin */}
          <div className="flex rounded-xl bg-gray-100 dark:bg-gray-800 p-1 mb-6">
            <button
              onClick={() => setIsAdmin(false)}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${!isAdmin ? 'bg-primary-500 text-white shadow' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
            >
              Student Login
            </button>
            <button
              onClick={() => setIsAdmin(true)}
              className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${isAdmin ? 'bg-primary-500 text-white shadow' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700'}`}
            >
              Admin Login
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                {isAdmin ? 'Admin Username' : 'Student Username'}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={form.username}
                  onChange={e => setForm({ ...form, username: e.target.value })}
                  placeholder={isAdmin ? 'admin' : 'e.g. student01'}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm px-4 py-3 rounded-lg border border-red-200 dark:border-red-800"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </motion.div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Verifying...
                </>
              ) : (
                `Login as ${isAdmin ? 'Admin' : 'Student'}`
              )}
            </button>
          </form>

          {/* Demo credentials */}
          {!isAdmin && (
            <div className="mt-5 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800 text-xs text-blue-700 dark:text-blue-300">
              <strong>Demo:</strong> Username: <code className="bg-white dark:bg-gray-800 px-1 rounded">student01</code> | Password: <code className="bg-white dark:bg-gray-800 px-1 rounded">123456</code>
            </div>
          )}

          {/* Support */}
          <div className="mt-6 pt-5 border-t border-gray-100 dark:border-gray-800 text-center">
            <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">Having trouble logging in? Contact support:</p>
            <div className="flex justify-center gap-4">
              <a href="tel:8796305235" className="flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 hover:underline">
                <Phone className="w-3.5 h-3.5" />
                8796305235
              </a>
              <a href="mailto:support@anishawedumark.com" className="flex items-center gap-1.5 text-xs text-primary-600 dark:text-primary-400 hover:underline">
                <Mail className="w-3.5 h-3.5" />
                Email Support
              </a>
            </div>
          </div>
        </motion.div>

        <p className="text-center text-blue-200 text-xs mt-6">
          <Link href="/" className="hover:text-white transition-colors">← Back to Home</Link>
        </p>
      </div>
    </div>
  )
}
