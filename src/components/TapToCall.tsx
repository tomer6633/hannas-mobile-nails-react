import { business } from '../data/BusinessData'

export default function TapToCall() {
  return (
    <a
      href={business.phoneTel}
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-center gap-2 bg-deeprose text-white py-4 text-lg font-display font-semibold tracking-wide shadow-lg md:hidden"
      style={{ backgroundColor: '#9B3A5A' }}
    >
      <span>📞</span>
      <span>Tap to Book — {business.phone}</span>
    </a>
  )
}
