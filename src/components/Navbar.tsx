import { useState } from 'react'
import { Link } from 'react-router-dom'
import { business } from '../data/BusinessData'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-white/95 backdrop-blur shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="font-display text-xl font-bold tracking-wide" style={{ color: '#9B3A5A' }}>
          Hanna's Mobile Nails
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
          <a href="#services" className="hover:text-rose-600 transition-colors">Services</a>
          <a href="#about" className="hover:text-rose-600 transition-colors">About</a>
          <a href="#reviews" className="hover:text-rose-600 transition-colors">Reviews</a>
          <a
            href={business.phoneTel}
            className="px-5 py-2 rounded-full text-white font-semibold transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#9B3A5A' }}
          >
            📞 {business.phone}
          </a>
        </div>

        {/* Mobile hamburger */}
        <button className="md:hidden p-2" onClick={() => setOpen(!open)}>
          <div className="w-6 h-0.5 bg-gray-700 mb-1.5 transition-all" />
          <div className="w-6 h-0.5 bg-gray-700 mb-1.5 transition-all" />
          <div className="w-6 h-0.5 bg-gray-700 transition-all" />
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-4 text-gray-700 font-medium">
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#reviews" onClick={() => setOpen(false)}>Reviews</a>
          <a href={business.phoneTel} className="text-rose-700 font-semibold">📞 {business.phone}</a>
        </div>
      )}
    </nav>
  )
}
