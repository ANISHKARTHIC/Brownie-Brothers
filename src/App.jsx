import Navbar       from './components/Navbar'
import Hero         from './components/Hero'
import Marquee      from './components/Marquee'
import Flavors      from './components/Flavors'
import WhyUs        from './components/WhyUs'
import Process      from './components/Process'
import PromoBanner  from './components/PromoBanner'
import Testimonials from './components/Testimonials'
import Gallery      from './components/Gallery'
import Footer       from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen bg-dark text-cream">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Flavors />
        <Marquee reverse />
        <WhyUs />
        <Process />
        <PromoBanner />
        <Testimonials />
        <Gallery />
      </main>
      <Footer />
    </div>
  )
}
