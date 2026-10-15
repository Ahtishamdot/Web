import Hero from '../components/Hero.jsx'
import Problem from '../components/Problem.jsx'
import HowItWorks from '../components/HowItWorks.jsx'
import Categories from '../components/Categories.jsx'
import Safety from '../components/Safety.jsx'
import BothSides from '../components/BothSides.jsx'
import Testimonials from '../components/Testimonials.jsx'
import FAQ from '../components/FAQ.jsx'
import BottomCTA from '../components/BottomCTA.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <Categories />
      <Safety />
      <BothSides />
      <Testimonials />
      <FAQ />
      <BottomCTA />
    </>
  )
}
