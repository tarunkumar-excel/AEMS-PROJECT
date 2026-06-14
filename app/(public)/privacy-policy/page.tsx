import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy | AEMS Student Portal',
  description: 'Privacy policy of Anishaw Edu Mark Sales & Services — how we collect, use, and protect your data.',
}

export default function PrivacyPolicyPage() {
  const sections = [
    {
      title: '1. Information We Collect',
      content: 'We collect personal information that you provide when enrolling in our courses, including your name, email address, mobile number, educational details, and payment information. We also collect usage data from our student portal to improve your learning experience.',
    },
    {
      title: '2. How We Use Your Information',
      content: 'Your information is used to: (a) manage your student account and course enrollment, (b) send important notifications about your course, exams, and certificate status, (c) provide customer support, (d) improve our services and course offerings, and (e) comply with legal obligations.',
    },
    {
      title: '3. Data Storage & Security',
      content: 'Your data is stored securely on encrypted servers. We use Google Workspace infrastructure with industry-standard security practices. Passwords are stored in encrypted form and we never share your credentials with third parties.',
    },
    {
      title: '4. Sharing of Information',
      content: 'We do not sell, trade, or rent your personal information to third parties. We may share information with our authorized staff and trainers for educational purposes only. We may disclose information if required by law or to protect our rights.',
    },
    {
      title: '5. Cookies',
      content: 'Our student portal uses cookies to maintain your login session and remember your preferences. You can disable cookies in your browser settings, but this may affect functionality of the portal.',
    },
    {
      title: '6. Student Data Rights',
      content: 'You have the right to: (a) access your personal data, (b) request correction of inaccurate data, (c) request deletion of your account, and (d) receive a copy of your data. To exercise these rights, contact us at support@anishawedumark.com.',
    },
    {
      title: '7. Data Retention',
      content: 'We retain your academic records, attendance, and certificate information for a period of 7 years after course completion for verification purposes. Login credentials are deleted upon account closure.',
    },
    {
      title: '8. Changes to This Policy',
      content: 'We may update this privacy policy from time to time. We will notify you of any significant changes via email or a notice on our student portal. Continued use of our services after changes constitutes acceptance of the updated policy.',
    },
    {
      title: '9. Contact Us',
      content: 'For any privacy-related concerns, contact us at: Email: support@anishawedumark.com | Phone: 8796305235',
    },
  ]

  return (
    <div>
      <section className="bg-primary text-white py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-white/70 text-sm">Last updated: June 2026</p>
        </div>
      </section>
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <p className="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
          At Anishaw Edu Mark Sales & Services ("AEMS"), we are committed to protecting your privacy. This policy explains how we collect, use, and safeguard your information when you use our student portal and services.
        </p>
        <div className="space-y-8">
          {sections.map((s, i) => (
            <div key={i}>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-2">{s.title}</h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">{s.content}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
