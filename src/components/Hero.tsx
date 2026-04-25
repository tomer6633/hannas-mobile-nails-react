import { useEffect, useRef } from 'react'
import { business } from '../data/BusinessData'

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY
        heroRef.current.style.backgroundPositionY = `${50 + scrollY * 0.3}%`
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1400&q=80')`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />

      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto mt-16">
        <p className="text-rose-300 font-display text-sm uppercase tracking-widest mb-4">
          Byron & London, ON · Mobile Nail Technician
        </p>
        <h1 className="font-display text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          {business.headline}
        </h1>
        <p className="text-white/85 text-lg md:text-xl font-body font-light mb-8 leading-relaxed">
          {business.subheadline}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={business.phoneTel}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-white font-display font-semibold text-lg transition-transform hover:scale-105 shadow-lg"
            style={{ backgroundColor: '#9B3A5A' }}
          >
            📞 Book Now — {business.phone}
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/20 border border-white/50 text-white font-display font-semibold text-lg backdrop-blur hover:bg-white/30 transition-colors"
          >
            View Services
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/80 text-sm font-body">
          <span>⭐ {business.rating} Stars</span>
          <span>·</span>
          <span>{business.reviewCount}+ Google Reviews</span>
          <span>·</span>
          <span>Byron & All of London</span>
          <span>·</span>
          <span>7 Days a Week</span>
        </div>
      </div>
    </div>
  )
}
