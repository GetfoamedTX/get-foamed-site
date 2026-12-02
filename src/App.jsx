import Nav from "./components/Nav.jsx"
import Hero from "./components/Hero.jsx"
import SocialProof from "./components/SocialProof.jsx"
import About from "./components/About.jsx"
import Packages from "./components/Packages.jsx"
import Tiers from "./components/Tiers.jsx"
import Glow from "./components/Glow.jsx"
import Gallery from "./components/Gallery.jsx"
import WhatYouNeed from "./components/WhatYouNeed.jsx"
import FAQ from "./components/FAQ.jsx"
import BookingTerms from "./components/BookingTerms.jsx"
import BookingForm from "./components/BookingForm.jsx"
import Footer from "./components/Footer.jsx"
import StickyMobileCta from "./components/StickyMobileCta.jsx"

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Packages />
        <Tiers />
        <Glow />
        <Gallery />
        <WhatYouNeed />
        <FAQ />
        <BookingTerms />
        <BookingForm />
      </main>
      <Footer />
      <StickyMobileCta />
    </>
  )
}
