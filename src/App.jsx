import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Hero from './components/sections/Hero'
import Features from './components/sections/Features'
import Inside from './components/sections/Inside'
import Journey from './components/sections/Journey'
import Roles from './components/sections/Roles'
import GetStarted from './components/sections/GetStarted'
import Download from './components/sections/Download'
import Faq from './components/sections/Faq'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Inside />
        <Journey />
        <Roles />
        <GetStarted />
        <Download />
        <Faq />
      </main>
      <Footer />
    </>
  )
}
