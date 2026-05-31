import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ModeToggle from './components/ModeToggle'
import FeatureGrid from './components/FeatureGrid'
import FlexibilitySection from './components/FlexibilitySection'
import BrandSection from './components/BrandSection'

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#080B12' }}>
      <Navbar />
      <main>
        <Hero />
        <ModeToggle />
        <FeatureGrid />
        <FlexibilitySection />
        <BrandSection />
        <div style={{ height: 120 }} />
      </main>
    </div>
  )
}
