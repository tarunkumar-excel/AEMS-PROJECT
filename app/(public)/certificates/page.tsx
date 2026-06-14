'use client'
import { useState } from 'react'
import { Shield, CheckCircle, XCircle, Search } from 'lucide-react'

export default function CertificatesPage() {
  const [certNo, setCertNo] = useState('')
  const [result, setResult] = useState<'valid' | 'invalid' | null>(null)
  const [loading, setLoading] = useState(false)

  const handleVerify = async () => {
    if (!certNo.trim()) return
    setLoading(true)
    setResult(null)
    await new Promise(r => setTimeout(r, 1200))
    // Demo: any cert starting with AEMS/ is "valid"
    setResult(certNo.toUpperCase().startsWith('AEMS/') ? 'valid' : 'invalid')
    setLoading(false)
  }

  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Certificate Verification</h1>
          <p className="text-xl text-white/80">Verify the authenticity of AEMS certificates online</p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-2xl mx-auto">
        {/* Verify Form */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">Verify Certificate</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Enter the certificate number to verify</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Certificate Number *
              </label>
              <input
                type="text"
                value={certNo}
                onChange={e => setCertNo(e.target.value)}
                placeholder="e.g. AEMS/2026/AEMS001"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                onKeyDown={e => e.key === 'Enter' && handleVerify()}
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1.5">
                Format: AEMS/YEAR/ENROLLMENT_NO (e.g. AEMS/2026/AEMS001)
              </p>
            </div>

            <button
              onClick={handleVerify}
              disabled={loading || !certNo.trim()}
              className="w-full bg-primary text-white font-semibold py-3.5 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Verifying...</>
              ) : (
                <><Search className="w-4 h-4" /> Verify Certificate</>
              )}
            </button>
          </div>

          {/* Result */}
          {result && (
            <div className={`mt-6 p-5 rounded-xl ${result === 'valid' ? 'bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800'}`}>
              <div className="flex items-center gap-3">
                {result === 'valid'
                  ? <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  : <XCircle className="w-6 h-6 text-red-500 flex-shrink-0" />}
                <div>
                  <div className={`font-bold ${result === 'valid' ? 'text-green-800 dark:text-green-200' : 'text-red-700 dark:text-red-300'}`}>
                    {result === 'valid' ? '✓ Certificate Verified!' : '✗ Certificate Not Found'}
                  </div>
                  <div className={`text-sm mt-0.5 ${result === 'valid' ? 'text-green-600 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                    {result === 'valid'
                      ? 'This is a genuine AEMS certificate issued by Anishaw Edu Mark Sales & Services.'
                      : 'No certificate found with this number. Please check and try again, or contact support.'}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Info */}
        <div className="mt-6 bg-primary/5 dark:bg-primary/10 rounded-2xl p-5 border border-primary/20">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">About Certificate Verification</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
            AEMS issues verifiable digital certificates upon course completion. Each certificate has a unique number printed on it (format: AEMS/YEAR/ENROLLMENT). For verification disputes or certificate re-issuance, contact us at <strong>support@anishawedumark.com</strong> or call <strong>8796305235</strong>.
          </p>
        </div>
      </section>
    </div>
  )
}
