import { useEffect, useRef } from 'react'
import { business } from '../data/BusinessData'

export default function ReviewSection() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          sectionRef.current?.querySelectorAll('.review-card').forEach((el, i) => {
            setTimeout(() => {
              el.classList.add('opacity-100', 'translate-y-0')
              el.classList.remove('opacity-0', 'translate-y-6')
            }, i * 150)
          })
        }
      },
      { threshold: 0.2 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="reviews" className="py-20 px-4" style={{ backgroundColor: '#F9EAEC' }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-display uppercase tracking-widest mb-2" style={{ color: '#9B3A5A' }}>
            What Clients Say
          </p>
          <h2 className="font-display text-4xl font-bold text-gray-800">
            {business.rating}★ · {business.reviewCount}+ Google Reviews
          </h2>
        </div>
        <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {business.reviews.map((review, i) => (
            <div
              key={i}
              className="review-card opacity-0 translate-y-6 transition-all duration-600 ease-out bg-white rounded-2xl p-6 shadow-sm"
            >
              <div className="flex mb-3">
                {[...Array(review.stars)].map((_, s) => (
                  <span key={s} className="text-yellow-400 text-lg">★</span>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-4 italic">"{review.text}"</p>
              <p className="font-semibold text-sm" style={{ color: '#9B3A5A' }}>— {review.name}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <a
            href={business.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm font-semibold underline"
            style={{ color: '#9B3A5A' }}
          >
            Read all {business.reviewCount}+ reviews on Google →
          </a>
        </div>
      </div>
    </section>
  )
}
