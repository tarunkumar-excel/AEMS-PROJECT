import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms & Conditions | AEMS Student Portal',
  description: 'Terms and conditions for using AEMS student portal and enrolling in courses at Anishaw Edu Mark Sales & Services.',
}

export default function TermsPage() {
  const sections = [
    { title: '1. Acceptance of Terms', content: 'By enrolling in any course or using the AEMS Student Portal, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our services.' },
    { title: '2. Enrollment & Admission', content: 'Enrollment is confirmed only upon full payment of course fees. AEMS reserves the right to deny admission at its discretion. Students must provide accurate information during enrollment.' },
    { title: '3. Course Fees & Payment', content: 'Course fees are to be paid in advance before joining the batch. Fees once paid are non-refundable except as per our Refund Policy. Fee receipts will be issued for all payments.' },
    { title: '4. Attendance Policy', content: 'Students must maintain a minimum of 75% attendance to be eligible for the course completion certificate. Attendance is tracked and recorded in our system.' },
    { title: '5. Student Portal Access', content: 'Login credentials are for personal use only and must not be shared. AEMS is not responsible for unauthorized access due to credential sharing. Misuse of the portal may result in account suspension.' },
    { title: '6. Study Materials', content: 'All study materials provided (notes, videos, assignments) are for personal educational use only. Students must not copy, distribute, or commercially exploit any course materials.' },
    { title: '7. Certificate Issuance', content: 'Certificates are issued only upon meeting eligibility criteria (attendance, assessments, and fee clearance). Certificates are the property of AEMS and falsification is prohibited.' },
    { title: '8. Code of Conduct', content: 'Students are expected to maintain discipline, respect for faculty and peers, and ethical behavior. AEMS reserves the right to expel students for misconduct without fee refund.' },
    { title: '9. Modification of Terms', content: 'AEMS reserves the right to modify these terms at any time. Continued use of our services after changes implies acceptance of the updated terms.' },
    { title: '10. Governing Law', content: 'These terms are governed by Indian law. Any disputes shall be subject to the jurisdiction of courts in the applicable district.' },
  ]

  return (
    <div>
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Terms & Conditions</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>
      <section className="py-12 px-4 max-w-3xl mx-auto space-y-8">
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{s.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{s.content}</p>
          </div>
        ))}
        <div className="bg-primary/5 dark:bg-primary/10 rounded-xl p-5 border border-primary/20">
          <p className="text-sm text-gray-700 dark:text-gray-300">
            For queries about these terms, contact: <strong>support@anishawedumark.com</strong> | <strong>8796305235</strong>
          </p>
        </div>
      </section>
    </div>
  )
}
