import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Refund Policy | AEMS Student Portal',
  description: 'Refund and cancellation policy for AEMS courses at Anishaw Edu Mark Sales & Services.',
}

export default function RefundPolicyPage() {
  return (
    <div>
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Refund Policy</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>
      <section className="py-12 px-4 max-w-3xl mx-auto space-y-8">
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          We at Anishaw Edu Mark Sales & Services (AEMS) strive to provide the highest quality education. Please read our refund policy carefully before enrolling.
        </p>

        {[
          { title: '1. General Policy', content: 'Course fees, once paid, are generally non-refundable. We encourage students to attend a demo class or consult our counselors before enrolling to ensure the course meets their expectations.' },
          { title: '2. Refund Eligibility', content: 'Refunds may be considered under the following exceptional circumstances: (a) Course cancellation by AEMS due to insufficient batch size, (b) Duplicate payment made for the same enrollment, (c) Medical emergency supported by valid medical documentation within 7 days of enrollment.' },
          { title: '3. Refund Timeline', content: 'If a refund is approved, it will be processed within 7-14 working days via the original payment method. Cash refunds will be made in person at the institute.' },
          { title: '4. Partial Refunds', content: 'Partial refunds (up to 50% of course fee) may be issued if the request is made within 3 days of enrollment and before the second class session, subject to management approval.' },
          { title: '5. Non-Refundable Situations', content: 'No refund will be given if: (a) Student decides to discontinue mid-course, (b) Student fails to attend classes, (c) Student is expelled for misconduct, (d) Request is made after 7 days of enrollment, (e) Digital study materials have been accessed/downloaded.' },
          { title: '6. Course Transfer', content: 'Students who wish to switch courses within 7 days of enrollment may do so by paying the difference in fee (if any). No refund is given for the original course fee in case of downgrade.' },
          { title: '7. Batch Change', content: 'Students may request a batch change (morning/evening) once during the course duration at no extra charge, subject to seat availability.' },
          { title: '8. Contact for Refund Requests', content: 'To initiate a refund request, email us at support@anishawedumark.com with subject "Refund Request - [Enrollment No]" or visit the institute in person. Phone: 8796305235' },
        ].map((s, i) => (
          <div key={i}>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{s.title}</h2>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{s.content}</p>
          </div>
        ))}

        <div className="bg-orange-50 dark:bg-orange-950 rounded-xl p-5 border border-orange-200 dark:border-orange-800">
          <p className="text-sm text-orange-700 dark:text-orange-300 font-medium">
            ℹ Note: All refund decisions are at the sole discretion of AEMS management. The management decision shall be final and binding.
          </p>
        </div>
      </section>
    </div>
  )
}
