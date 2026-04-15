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
import {NoticeBar} from "./sections/NoticeBar.jsx";


function App() {
    const topNotice =
        'Risk Warning: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 86% of retail investor accounts lose money when trading CFDs with this provider.'

    const bottomNotice =
        'Risk Warning: CFDs are complex instruments and come with a high risk of losing money rapidly due to leverage. 86% of retail investor accounts lose money when trading CFDs with this provider. You should consider whether you understand how CFDs work and whether you can afford to take the high risk of losing your money. The value of an investment in stocks and shares can fall as well as rise, so you may get back less than you invested. Past performance is no guarantee of future results. LIBERTEX is a trading platform used by Indication Investments Ltd., a Cyprus Investment Firm, which is regulated and supervised by the Cyprus Securities and Exchange Commission (CySEC) with CIF License number 164/12 and provides investment services to the European Economic Area and Switzerland. Indication Investments Ltd. operates a Representative Office in Germany, registered with BaFin (BaFin ID: 10161686 / Bak No.: 161686).'

    return (
        <div className="site" id="top">
            <NoticeBar text={topNotice} closable storageKey="top-risk-warning" />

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

            <NoticeBar text={bottomNotice} bottom />
        </div>
    )
}

export default App