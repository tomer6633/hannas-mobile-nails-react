import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import StatsBar from '../components/StatsBar'
import ServiceCard from '../components/ServiceCard'
import ReviewSection from '../components/ReviewSection'
import { business } from '../data/BusinessData'

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <StatsBar />

      {/* Services */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm font-display uppercase tracking-widest mb-2" style={{ color: '#9B3A5A' }}>
              What We Offer
            </p>
            <h2 className="font-display text-4xl font-bold text-gray-800">Mobile Nail Services</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto font-body">
              Everything you'd get at a top salon — brought straight to your front door in Byron and all of London.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {business.services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 px-4" style={{ backgroundColor: '#F5E6E0' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="md:w-1/2">
            <img
              src="https://images.unsplash.com/photo-1604902396830-aca29e19b067?w=800&q=80"
              alt="Hanna's Mobile Nail Service"
              className="rounded-2xl shadow-lg w-full object-cover h-80"
            />
          </div>
          <div className="md:w-1/2">
            <p className="text-sm font-display uppercase tracking-widest mb-3" style={{ color: '#9B3A5A' }}>
              About Hanna
            </p>
            <h2 className="font-display text-4xl font-bold text-gray-800 mb-4">
              Your Salon, Wherever You Are
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4 font-body">
              Hanna brings salon-quality nail care to Byron and all of London, Ontario. With over 252 five-star reviews, she's built a reputation for meticulous technique, beautiful results, and a genuinely relaxing experience — all in the comfort of your own home.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6 font-body">
              From full acrylic sets to nano-blading and luxury pedicures, every service is done with premium products and complete attention to detail. No rushing, no waiting rooms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={business.phoneTel}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-display font-semibold hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#9B3A5A' }}
              >
                📞 Book Now
              </a>
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 rounded-full border font-display font-semibold hover:bg-white transition-colors"
                style={{ borderColor: '#9B3A5A', color: '#9B3A5A' }}
              >
                View Work on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      <ReviewSection />

      {/* Contact / CTA */}
      <section className="py-20 px-4 bg-white text-center">
        <div className="max-w-xl mx-auto">
          <h2 className="font-display text-4xl font-bold text-gray-800 mb-4">Ready to Book?</h2>
          <p className="text-gray-500 font-body mb-8">
            Call or text Hanna directly. Available 7 days a week, 9 AM – 7 PM across Byron and London, ON.
          </p>
          <a
            href={business.phoneTel}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-full text-white font-display font-bold text-xl hover:opacity-90 transition-opacity shadow-lg"
            style={{ backgroundColor: '#9B3A5A' }}
          >
            📞 {business.phone}
          </a>
          <div className="mt-6 flex justify-center gap-6 text-sm text-gray-400">
            <span>{business.hours}</span>
          </div>
          <div className="mt-4 flex justify-center gap-6">
            <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="text-sm underline" style={{ color: '#9B3A5A' }}>Instagram</a>
            <a href={business.facebook} target="_blank" rel="noopener noreferrer" className="text-sm underline" style={{ color: '#9B3A5A' }}>Facebook</a>
            <a href={business.googleMaps} target="_blank" rel="noopener noreferrer" className="text-sm underline" style={{ color: '#9B3A5A' }}>Google Maps</a>
          </div>
        </div>
      </section>

      {/* Footer spacer for mobile tap-to-call bar */}
      <div className="h-16 md:h-0" />
    </div>
  )
}
