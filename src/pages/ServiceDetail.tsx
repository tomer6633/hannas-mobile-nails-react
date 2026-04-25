import { useParams, Link } from 'react-router-dom'
import { business } from '../data/BusinessData'
import Navbar from '../components/Navbar'
import TapToCall from '../components/TapToCall'

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = business.services.find((s) => s.slug === slug)

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-gray-500 mb-4">Service not found.</p>
        <Link to="/" className="underline" style={{ color: '#9B3A5A' }}>Back to Home</Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <TapToCall />

      {/* Hero */}
      <div className="relative h-72 md:h-96 mt-14 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-white">{service.name}</h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link to="/" className="text-sm font-semibold mb-8 inline-block" style={{ color: '#9B3A5A' }}>
          ← Back to all services
        </Link>
        <p className="text-gray-600 text-lg leading-relaxed mb-10 font-body">{service.description}</p>

        <h3 className="font-display text-2xl font-bold text-gray-800 mb-5">What's Included</h3>
        <ul className="space-y-3 mb-12">
          {service.details.map((detail, i) => (
            <li key={i} className="flex items-center gap-3 text-gray-700 font-body">
              <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: '#9B3A5A' }} />
              {detail}
            </li>
          ))}
        </ul>

        <div className="p-8 rounded-2xl text-center" style={{ backgroundColor: '#F9EAEC' }}>
          <h3 className="font-display text-2xl font-bold text-gray-800 mb-3">
            Ready to Book {service.name}?
          </h3>
          <p className="text-gray-500 mb-6 font-body">
            Call or text Hanna directly. Available 7 days a week across Byron & London.
          </p>
          <a
            href={business.phoneTel}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-display font-bold text-lg hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#9B3A5A' }}
          >
            📞 {business.phone}
          </a>
        </div>
      </div>

      <div className="h-16 md:h-0" />
    </div>
  )
}
