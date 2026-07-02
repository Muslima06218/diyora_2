import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import About from './components/About.jsx'
import Products from './components/Products.jsx'
import Reviews from './components/Reviews.jsx'
import Gallery from './components/Gallery.jsx'
import FAQ from './components/FAQ.jsx'
import Location from './components/Location.jsx'
import Footer from './components/Footer.jsx'
import ContactFab from './components/ContactFab.jsx'
import { useSiteData } from './useSiteData.js'

export default function Site() {
  const { products, gallery, settings, loading } = useSiteData()
  return (
    <>
      <Navbar settings={settings} />
      <main>
        <Hero settings={settings} />
        <Marquee />
        <About />
        <Products products={products} loading={loading} settings={settings} />
        <Reviews />
        <Gallery gallery={gallery} settings={settings} />
        <FAQ />
        <Location settings={settings} />
      </main>
      <Footer settings={settings} />
      <ContactFab settings={settings} />
    </>
  )
}
