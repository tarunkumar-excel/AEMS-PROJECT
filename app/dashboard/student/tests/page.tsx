'use client'
// app/dashboard/student/tests/page.tsx
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Clock, CheckCircle, XCircle, Trophy, ArrowRight, RotateCcw } from 'lucide-react'
import DashboardSidebar from '@/components/dashboard/Sidebar'
import TopNav from '@/components/dashboard/TopNav'
import { toast } from 'sonner'
import type { Student } from '@/types'

const DEMO_TESTS = [
  {
    id: 'test1',
    title: 'Chapter 1 - Computer Basics MCQ',
    duration: 20,
    totalQuestions: 10,
    passingScore: 60,
    questions: [
      { id: 'q1', question: 'What does CPU stand for?', options: ['Central Processing Unit', 'Computer Processing Unit', 'Central Program Unit', 'Computer Program Unit'], correctAnswer: 0 },
      { id: 'q2', question: 'Which of these is an input device?', options: ['Monitor', 'Printer', 'Keyboard', 'Speaker'], correctAnswer: 2 },
      { id: 'q3', question: 'What is the full form of RAM?', options: ['Read Access Memory', 'Random Access Memory', 'Rapid Access Memory', 'Read/Write Access Memory'], correctAnswer: 1 },
      { id: 'q4', question: 'Which storage is non-volatile?', options: ['RAM', 'Cache', 'ROM', 'Register'], correctAnswer: 2 },
      { id: 'q5', question: 'What is 1 GB equal to?', options: ['1000 MB', '1024 MB', '1024 KB', '1000 KB'], correctAnswer: 1 },
    ]
  },
  {
    id: 'test2',
    title: 'MS Office - Word & Excel Basics',
    duration: 15,
    totalQuestions: 8,
    passingScore: 60,
    questions: [
      { id: 'q1', question: 'Which shortcut is used to Save a document in MS Word?', options: ['Ctrl+P', 'Ctrl+S', 'Ctrl+D', 'Ctrl+Z'], correctAnswer: 1 },
      { id: 'q2', question: 'Which function adds numbers in Excel?', options: ['ADD()', 'TOTAL()', 'SUM()', 'COUNT()'], correctAnswer: 2 },
      { id: 'q3', question: 'Default file extension for MS Word 2019 is:', options: ['.doc', '.docx', '.txt', '.odt'], correctAnswer: 1 },
      { id: 'q4', question: 'Which tab has the Paragraph formatting options?', options: ['Insert', 'View', 'Home', 'Design'], correctAnswer: 2 },
    ]
  },
]

type TestState = 'list' | 'active' | 'result'

export default function TestsPage() {
  const [student, setStudent] = useState<Student | null>(null)
  const [testState, setTestState] = useState<TestState>('list')
  const [activeTest, setActiveTest] = useState<typeof DEMO_TESTS[0] | null>(null)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [currentQ, setCurrentQ] = useState(0)
  const [timeLeft, setTimeLeft] = useState(0)
  const [result, setResult] = useState<any>(null)

  useEffect(() => {
    const stored = localStorage.getItem('aems_user')
    if (!stored) { window.location.href = '/auth/login'; return }
    setStudent(JSON.parse(stored))
  }, [])

  useEffect(() => {
    if (testState !== 'active' || !activeTest) return
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(timer); submitTest(); return 0 }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [testState, activeTest])

  const startTest = (test: typeof DEMO_TESTS[0]) => {
    setActiveTest(test)
    setAnswers({})
    setCurrentQ(0)
    setTimeLeft(test.duration * 60)
    setTestState('active')
  }

  const selectAnswer = (qId: string, idx: number) => {
    setAnswers(prev => ({ ...prev, [qId]: idx }))
  }

  const submitTest = () => {
    if (!activeTest) return
    const correct = activeTest.questions.filter(q => answers[q.id] === q.correctAnswer).length
    const total = activeTest.questions.length
    const pct = Math.round((correct / total) * 100)
    const passed = pct >= activeTest.passingScore
    setResult({ correct, total, pct, passed, test: activeTest })
    setTestState('result')
    toast.success(`Test submitted! Score: ${pct}%`)
  }

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`

  if (!student) return null

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <DashboardSidebar userName={student.name} course={student.course} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopNav title="Mock Tests" />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {/* Test List */}
              {testState === 'list' && (
                <motion.div key="list" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  <h2 className="font-display font-bold text-gray-900 dark:text-white text-xl mb-5">Available Tests</h2>
                  <div className="space-y-4">
                    {DEMO_TESTS.map((test, i) => (
                      <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-5 flex items-center gap-4"
                      >
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/30 rounded-xl flex items-center justify-center shrink-0">
                          <FileText className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 dark:text-white">{test.title}</h3>
                          <div className="flex gap-4 mt-1 text-xs text-gray-500 dark:text-gray-400">
                            <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{test.duration} min</span>
                            <span>{test.questions.length} Questions</span>
                            <span>Pass: {test.passingScore}%</span>
                          </div>
                        </div>
                        <button
                          onClick={() => startTest(test)}
                          className="btn-primary flex items-center gap-2 text-sm py-2 px-4"
                        >
                          Start <ArrowRight className="w-4 h-4" />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Active Test */}
              {testState === 'active' && activeTest && (
                <motion.div key="active" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  {/* Timer & Progress */}
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="font-display font-bold text-gray-900 dark:text-white">{activeTest.title}</h2>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Question {currentQ + 1} of {activeTest.questions.length}
                      </p>
                    </div>
                    <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono font-bold text-lg ${timeLeft <= 60 ? 'bg-red-100 text-red-600' : 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'}`}>
                      <Clock className="w-5 h-5" />
                      {formatTime(timeLeft)}
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="h-2 bg-gray-100 dark:bg-gray-800 rounded-full mb-6">
                    <div
                      className="h-full bg-primary-500 rounded-full transition-all"
                      style={{ width: `${((currentQ + 1) / activeTest.questions.length) * 100}%` }}
                    />
                  </div>

                  {/* Question */}
                  <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-6">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-5">
                      Q{currentQ + 1}. {activeTest.questions[currentQ].question}
                    </h3>
                    <div className="space-y-3">
                      {activeTest.questions[currentQ].options.map((opt, idx) => (
                        <button
                          key={idx}
                          onClick={() => selectAnswer(activeTest.questions[currentQ].id, idx)}
                          className={`w-full text-left px-4 py-3.5 rounded-xl border-2 transition-all text-sm font-medium ${
                            answers[activeTest.questions[currentQ].id] === idx
                              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300'
                              : 'border-gray-100 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:border-primary-200'
                          }`}
                        >
                          <span className="font-semibold mr-2">{String.fromCharCode(65 + idx)}.</span>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between mt-5">
                    <button
                      onClick={() => setCurrentQ(q => Math.max(0, q - 1))}
                      disabled={currentQ === 0}
                      className="px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium disabled:opacity-40"
                    >
                      ← Previous
                    </button>
                    {currentQ < activeTest.questions.length - 1 ? (
                      <button
                        onClick={() => setCurrentQ(q => q + 1)}
                        className="btn-primary px-5 py-2.5 text-sm"
                      >
                        Next →
                      </button>
                    ) : (
                      <button
                        onClick={submitTest}
                        className="btn-secondary px-5 py-2.5 text-sm flex items-center gap-2"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Submit Test
                      </button>
                    )}
                  </div>

                  {/* Q Navigator */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {activeTest.questions.map((q, i) => (
                      <button
                        key={q.id}
                        onClick={() => setCurrentQ(i)}
                        className={`w-8 h-8 rounded-lg text-xs font-bold transition-colors ${
                          i === currentQ ? 'bg-primary-500 text-white' :
                          answers[q.id] !== undefined ? 'bg-green-100 text-green-700' :
                          'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Result */}
              {testState === 'result' && result && (
                <motion.div key="result" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                  <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-700 p-8 text-center">
                    <div className={`w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center ${result.passed ? 'bg-green-100' : 'bg-red-100'}`}>
                      {result.passed
                        ? <Trophy className="w-10 h-10 text-green-600" />
                        : <XCircle className="w-10 h-10 text-red-500" />
                      }
                    </div>
                    <h2 className={`text-3xl font-display font-bold mb-1 ${result.passed ? 'text-green-600' : 'text-red-500'}`}>
                      {result.passed ? 'Congratulations!' : 'Better Luck Next Time'}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mb-6">{result.test.title}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">{result.pct}%</div>
                        <div className="text-xs text-gray-500">Score</div>
                      </div>
                      <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                        <div className="text-2xl font-bold text-green-600">{result.correct}</div>
                        <div className="text-xs text-gray-500">Correct</div>
                      </div>
                      <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4">
                        <div className="text-2xl font-bold text-red-500">{result.total - result.correct}</div>
                        <div className="text-xs text-gray-500">Wrong</div>
                      </div>
                    </div>

                    <div className={`inline-block px-4 py-2 rounded-full font-semibold mb-6 ${result.passed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {result.passed ? '✅ PASSED' : '❌ FAILED'} — Passing Score: {result.test.passingScore}%
                    </div>

                    <div className="flex gap-3 justify-center">
                      <button
                        onClick={() => startTest(result.test)}
                        className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800"
                      >
                        <RotateCcw className="w-4 h-4" />
                        Retake Test
                      </button>
                      <button
                        onClick={() => setTestState('list')}
                        className="btn-primary px-5 py-2.5 text-sm"
                      >
                        All Tests
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  )
}
