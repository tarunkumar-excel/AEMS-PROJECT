'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Award, Download, Eye, CheckCircle, Clock, AlertCircle, Shield } from 'lucide-react'

export default function CertificatePage() {
  const [student, setStudent] = useState<{ name: string; enrollmentNo: string; course: string; attendance: string; progress: string; certificateLink: string } | null>(null)

  useEffect(() => {
    const data = localStorage.getItem('aems-student')
    if (data) setStudent(JSON.parse(data))
  }, [])

  const attendance = parseInt(student?.attendance || '90')
  const progress = parseInt(student?.progress || '75')
  const eligible = attendance >= 75 && progress >= 80

  const requirements = [
    { label: 'Minimum 75% Attendance', met: attendance >= 75, value: `${attendance}%` },
    { label: 'Complete 80% Course', met: progress >= 80, value: `${progress}%` },
    { label: 'Complete Mock Test', met: true, value: 'Done' },
    { label: 'Profile Complete', met: true, value: 'Done' },
  ]

  const certNumber = `AEMS/${new Date().getFullYear()}/${student?.enrollmentNo || 'XXXX'}`

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Certificate</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Your course completion certificate</p>
      </motion.div>

      {/* Status Banner */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className={`rounded-2xl p-6 ${eligible ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' : 'bg-orange-50 dark:bg-orange-950 border border-orange-200 dark:border-orange-800'}`}
      >
        <div className="flex items-center gap-4">
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${eligible ? 'bg-green-100 dark:bg-green-900' : 'bg-orange-100 dark:bg-orange-900'}`}>
            {eligible ? <Award className="w-7 h-7 text-green-600" /> : <Clock className="w-7 h-7 text-orange-500" />}
          </div>
          <div>
            <h2 className={`text-lg font-bold ${eligible ? 'text-green-800 dark:text-green-200' : 'text-orange-800 dark:text-orange-200'}`}>
              {eligible ? '🎉 Certificate Ready!' : '⏳ Certificate Pending'}
            </h2>
            <p className={`text-sm mt-0.5 ${eligible ? 'text-green-600 dark:text-green-400' : 'text-orange-600 dark:text-orange-400'}`}>
              {eligible
                ? 'Congratulations! You have met all requirements for the certificate.'
                : 'Complete the remaining requirements to unlock your certificate.'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Requirements Checklist */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Eligibility Requirements</h2>
        <div className="space-y-3">
          {requirements.map((req, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${req.met ? 'bg-green-100' : 'bg-gray-200 dark:bg-gray-700'}`}>
                  {req.met
                    ? <CheckCircle className="w-4 h-4 text-green-600" />
                    : <AlertCircle className="w-4 h-4 text-gray-400" />}
                </div>
                <span className={`text-sm font-medium ${req.met ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'}`}>
                  {req.label}
                </span>
              </div>
              <span className={`text-sm font-bold ${req.met ? 'text-green-600' : 'text-orange-500'}`}>{req.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Certificate Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800"
      >
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Certificate Preview</h2>

        {/* Certificate Design */}
        <div className={`relative rounded-2xl overflow-hidden ${!eligible ? 'opacity-40 blur-sm pointer-events-none' : ''}`}>
          <div
            className="p-8 text-center"
            style={{ background: 'linear-gradient(135deg, #0F4C81 0%, #1a6bb5 50%, #0F4C81 100%)', minHeight: '280px' }}
          >
            {/* Border Design */}
            <div className="border-2 border-yellow-400/60 rounded-xl p-6 relative">
              <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-yellow-400 rounded-tl" />
              <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-yellow-400 rounded-tr" />
              <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-yellow-400 rounded-bl" />
              <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-yellow-400 rounded-br" />

              <div className="mb-3">
                <Award className="w-10 h-10 text-yellow-400 mx-auto" />
              </div>
              <p className="text-yellow-300 text-xs tracking-widest uppercase mb-1">Anishaw Edu Mark Sales & Services</p>
              <h3 className="text-white text-2xl font-bold mb-1">Certificate of Completion</h3>
              <p className="text-yellow-200 text-sm mb-3">This is to certify that</p>
              <p className="text-yellow-400 text-xl font-bold mb-1">{student?.name || 'Student Name'}</p>
              <p className="text-white/80 text-sm mb-3">
                has successfully completed the course
              </p>
              <p className="text-yellow-300 text-lg font-semibold mb-4">{student?.course || 'CCC'}</p>
              <div className="flex justify-between items-end mt-4 text-white/60 text-xs">
                <span>Enrollment: {student?.enrollmentNo || 'AEMS001'}</span>
                <Shield className="w-6 h-6 text-yellow-400/60" />
                <span>Cert No: {certNumber}</span>
              </div>
            </div>
          </div>
        </div>

        {!eligible && (
          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-3">
            Complete all requirements to unlock your certificate
          </p>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-5">
          {student?.certificateLink ? (
            <>
              <a
                href={student.certificateLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary/90 transition-colors"
              >
                <Eye className="w-4 h-4" /> View Certificate
              </a>
              <a
                href={student.certificateLink}
                download
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-secondary text-white rounded-xl font-medium hover:bg-secondary/90 transition-colors"
              >
                <Download className="w-4 h-4" /> Download
              </a>
            </>
          ) : (
            <button
              disabled={!eligible}
              className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-medium transition-colors ${
                eligible
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Award className="w-4 h-4" />
              {eligible ? 'Request Certificate' : 'Complete Requirements First'}
            </button>
          )}
        </div>
      </motion.div>

      {/* Verification Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-primary/5 dark:bg-primary/10 rounded-2xl p-5 border border-primary/20"
      >
        <div className="flex items-start gap-3">
          <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <h3 className="text-sm font-semibold text-gray-900 dark:text-white">Certificate Verification</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              Your certificate can be verified online at our website using Certificate Number: <strong>{certNumber}</strong>.
              For any queries, contact support at <strong>8796305235</strong>.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
