import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Gallery | AEMS Student Portal',
  description: 'Photo gallery of AEMS — classrooms, events, student activities, and certificate distribution ceremonies.',
}

const categories = ['All', 'Classes', 'Events', 'Certificates', 'Infrastructure']

const placeholderItems = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: ['Classroom Training Session', 'Certificate Distribution', 'Computer Lab', 'Annual Event', 'Student Achievement', 'Digital Skills Workshop', 'Tally Training Class', 'Exam Day', 'Faculty Meeting', 'Placement Drive', 'Graphic Design Lab', 'Batch Completion'][i],
  category: ['Classes', 'Certificates', 'Infrastructure', 'Events', 'Certificates', 'Events', 'Classes', 'Classes', 'Events', 'Events', 'Infrastructure', 'Certificates'][i],
  gradient: ['from-blue-400 to-blue-600', 'from-green-400 to-green-600', 'from-purple-400 to-purple-600', 'from-orange-400 to-orange-600', 'from-pink-400 to-pink-600', 'from-teal-400 to-teal-600', 'from-indigo-400 to-indigo-600', 'from-red-400 to-red-600', 'from-yellow-400 to-yellow-600', 'from-cyan-400 to-cyan-600', 'from-violet-400 to-violet-600', 'from-emerald-400 to-emerald-600'][i],
}))

export default function GalleryPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-primary text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl text-white/80">Glimpses of life at Anishaw Edu Mark Sales & Services</p>
        </div>
      </section>

      <section className="py-16 px-4 max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {placeholderItems.map((item) => (
            <div key={item.id} className="group relative rounded-2xl overflow-hidden aspect-square cursor-pointer">
              <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                <div className="text-white/30 text-6xl">📸</div>
              </div>
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div>
                  <div className="text-white font-semibold text-sm">{item.title}</div>
                  <div className="text-white/70 text-xs mt-0.5">{item.category}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-gray-500 dark:text-gray-400 mt-8 text-sm">
          📸 More photos coming soon. Follow us on social media for latest updates.
        </p>
      </section>
    </div>
  )
}
