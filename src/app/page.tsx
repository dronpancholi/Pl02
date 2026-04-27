import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import WhyUs from '@/components/WhyUs'
import Reviews from '@/components/Reviews'
import FAQ from '@/components/FAQ'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import StickyCTA from '@/components/StickyCTA'

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <Services />
      <WhyUs />
      <Reviews />
      <FAQ />
      <ContactForm />
      <Footer />
      <StickyCTA />
    </main>
  )
}