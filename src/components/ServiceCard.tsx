import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

interface Service {
  slug: string
  name: string
  description: string
  image: string
}

export default function ServiceCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cardRef.current?.classList.add('opacity-100', 'translate-y-0')
          cardRef.current?.classList.remove('opacity-0', 'translate-y-8')
        }
      },
      { threshold: 0.15 }
    )
    if (cardRef.current) observer.observe(cardRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className="opacity-0 translate-y-8 transition-all duration-700 ease-out bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-shadow group"
    >
      <div className="h-52 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold mb-2" style={{ color: '#9B3A5A' }}>
          {service.name}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">{service.description}</p>
        <Link
          to={`/services/${service.slug}`}
          className="inline-flex items-center text-sm font-semibold hover:gap-2 transition-all"
          style={{ color: '#9B3A5A' }}
        >
          Learn more →
        </Link>
      </div>
    </div>
  )
}
