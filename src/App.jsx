import Header from './components/Header'
import HeroBanner from './components/HeroBanner'
import MainContentWithSidebar from './components/MainContentWithSidebar'
import Services from './components/Services'
import TrilingualServices from './components/TrilingualServices'
import Gallery from './components/Gallery'
import ContactCTA from './components/ContactCTA'
import CategoryBar from './components/CategoryBar'
import Footer from './components/Footer'
import WhatsAppFloat from './components/WhatsAppFloat'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroBanner />
      <MainContentWithSidebar />
      <Services />
      <TrilingualServices />
      <Gallery />
      <ContactCTA />
      <CategoryBar />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

export default App
