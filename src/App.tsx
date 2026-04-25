import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ServiceDetail from './pages/ServiceDetail'
import TapToCall from './components/TapToCall'

export default function App() {
  return (
    <BrowserRouter basename="/hannas-mobile-nails-react">
      <TapToCall />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
      </Routes>
    </BrowserRouter>
  )
}
