import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Categories from './components/Categories.jsx'
import Safety from './components/Safety.jsx'
import BothSides from './components/BothSides.jsx'
import Testimonials from './components/Testimonials.jsx'
import GetStarted from './components/GetStarted.jsx'
import FAQ from './components/FAQ.jsx'
import BottomCTA from './components/BottomCTA.jsx'
import Footer from './components/Footer.jsx'
import LoginModal from './components/LoginModal.jsx'
import WaitlistModal from './components/WaitlistModal.jsx'

export default function App() {
  const [modalOpen, setModalOpen] = useState(false)
  const openModal = useCallback(() => setModalOpen(true), [])
  const closeModal = useCallback(() => setModalOpen(false), [])
  const [loginOpen, setLoginOpen] = useState(false)
  const openLogin = useCallback(() => setLoginOpen(true), [])
  const closeLogin = useCallback(() => setLoginOpen(false), [])

  return (
    <div className="bg-light text-dark">
      <Header onLogin={openLogin} />
      <Hero onJoin={openModal} />
      <Problem />
      <HowItWorks />
      <Categories />
      <Safety />
      <BothSides />
      <Testimonials />
      <GetStarted />
      <FAQ />
      <BottomCTA onJoin={openModal} />
      <Footer />
      <LoginModal open={loginOpen} onClose={closeLogin} />
      <WaitlistModal open={modalOpen} onClose={closeModal} />
    </div>
  )
}
