import { Header } from './layout/Header.jsx'
import { Footer } from './layout/Footer.jsx'
import { Hero } from './sections/Hero.jsx'
import { WhyChooseUs } from './sections/WhyChooseUs.jsx'
import { Automation } from './sections/Automation.jsx'
import { Steps } from './sections/Steps.jsx'
import { Pricing } from './sections/Pricing.jsx'
import { TradeView } from './sections/TradeView.jsx'
import { Faqs } from './sections/Faqs.jsx'
import { Contact } from './sections/Contact.jsx'

function App() {
  return (
    <div className="site" id="top">
      <Header />
      <main className="page">
        <Hero />
        <WhyChooseUs />
        <Automation />
        <Steps />
        <Pricing />
        <TradeView />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
