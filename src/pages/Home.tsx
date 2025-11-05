import Footer from '../components/Footer'
import HomeFeatures from '../components/HomeFeatures'
import HomeHero from '../components/HomeHero'
import HomeReady from '../components/HomeReady'
import HomeSteps from '../components/HomeSteps'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col bg-linear-to-br from-gray-50 to-blue-50">
      <Navbar />
      <main className="grow container mx-auto px-4 sm:px-6 lg:px-8">
        <HomeHero />
        <HomeFeatures />
        <HomeSteps />
        <HomeReady />
      </main>
      <Footer />
    </div>
  )
}

export default Home