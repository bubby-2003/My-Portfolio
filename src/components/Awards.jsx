import { useEffect, useRef, useState } from 'react'
import { Award, X } from 'lucide-react'
import certificatePhoto from '../assets/award-certificate.jpg'
import ceremonyPhoto from '../assets/award-ceremony.jpg'

const photos = [
  { src: certificatePhoto, alt: 'Cognizant Bright Spark Award certificate presented to Venkat B M', caption: 'Certificate of Recognition — H1-2026 Awards' },
  { src: ceremonyPhoto, alt: 'Venkat B M receiving the Bright Spark Award at the Cognizant awards ceremony', caption: 'Receiving the award at the Cognizant ceremony, Bengaluru' },
]

export default function Awards({ darkMode }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [preview, setPreview] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!preview) return
    const onKey = (e) => { if (e.key === 'Escape') setPreview(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [preview])

  return (
    <section id="awards" ref={ref} className={`py-24 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className={`text-center mb-12 section-hidden ${visible ? 'section-visible' : ''}`}>
          <span className={`inline-block px-4 py-1 rounded-full text-sm font-semibold mb-4 ${
            darkMode ? 'bg-amber-500/10 text-amber-400' : 'bg-amber-50 text-amber-600'
          }`}>Recognition</span>
          <h2 className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            Awards &amp; <span className="gradient-text">Recognition</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full mx-auto" />
        </div>

        <div className={`grid lg:grid-cols-5 gap-8 items-start section-hidden ${visible ? 'section-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>

          {/* Award details */}
          <div className={`lg:col-span-2 p-6 sm:p-8 rounded-2xl border glow-card ${
            darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
          }`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center shadow-lg">
                <Award size={22} className="text-white" />
              </div>
              <div>
                <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Bright Spark Award</h3>
                <p className="text-sm font-semibold text-amber-500">Cognizant · H1-2026 Awards · Silver</p>
              </div>
            </div>

            <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Presented by <span className="font-semibold">Application Development &amp; Management and Digital Engineering (ADM &amp; DE)</span>,
              Cognizant, for my contributions to the <span className="font-semibold text-indigo-500">OnBoardIQ — CIB onboarding portal</span>.
            </p>

            <ul className="space-y-2 mb-5">
              {[
                'Showed maturity and ownership, delivering high-quality solutions across React and Java',
                'Used AI-assisted development to learn fast and speed up delivery',
                'Coordinated the trainee team across multiple modules for seamless delivery',
                'Supported adoption and the successful production deployment, now used to onboard CIB associates',
                'Appreciated by Markets leadership as a significant factor in the program’s success',
              ].map((item) => (
                <li key={item} className={`flex gap-2 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  <span className="text-amber-500 mt-0.5 flex-shrink-0">▸</span>{item}
                </li>
              ))}
            </ul>

            <div className={`text-xs px-3 py-2 rounded-lg inline-block ${
              darkMode ? 'bg-amber-500/10 text-amber-300 border border-amber-500/20' : 'bg-amber-50 text-amber-700 border border-amber-200'
            }`}>
              🏅 September 2026 · Category: Bright Spark Award
            </div>
          </div>

          {/* Photos */}
          <div className="lg:col-span-3 grid sm:grid-cols-2 gap-4">
            {photos.map((photo) => (
              <figure key={photo.caption} className={`rounded-2xl overflow-hidden border glow-card ${
                darkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white border-gray-100 shadow-sm'
              }`}>
                <button type="button" onClick={() => setPreview(photo)} className="block w-full cursor-zoom-in" aria-label={`View larger: ${photo.caption}`}>
                  <img src={photo.src} alt={photo.alt} loading="lazy"
                    className="w-full h-56 sm:h-64 object-cover transition-transform duration-500 hover:scale-105" />
                </button>
                <figcaption className={`px-4 py-3 text-xs font-medium ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {preview && (
        <div className="fixed inset-0 z-[100] bg-black/85 flex items-center justify-center p-4" onClick={() => setPreview(null)} role="dialog" aria-modal="true">
          <button type="button" onClick={() => setPreview(null)} aria-label="Close"
            className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20">
            <X size={22} />
          </button>
          <img src={preview.src} alt={preview.alt} className="max-w-full max-h-[90vh] rounded-xl shadow-2xl" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}
