import { useEffect, useRef } from 'react'
import { business } from '../data/BusinessData'

export default function StatsBar() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ref.current?.classList.add('opacity-100')
          ref.current?.classList.remove('opacity-0')
        }
      },
      { threshold: 0.3 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const stats = [
    { value: `${business.rating}★`, label: 'Google Rating' },
    { value: `${business.reviewCount}+`, label: 'Happy Clients' },
    { value: '7 Days', label: 'A Week' },
    { value: 'Byron', label: '& All of London' },
  ]

  return (
    <div
      ref={ref}
      className="opacity-0 transition-opacity duration-700 py-10 px-4"
      style={{ backgroundColor: '#9B3A5A' }}
    >
      <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
        {stats.map((s, i) => (
          <div key={i}>
            <div className="font-display text-3xl font-bold">{s.value}</div>
            <div className="text-white/70 text-sm mt-1 font-body">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
