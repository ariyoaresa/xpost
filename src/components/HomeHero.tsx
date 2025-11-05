import { Link } from 'react-router-dom'
import HomeImage from '../assets/homeimage.png'
const HomeHero = () => {
  return (
    <section className="py-12 md:py-20 px-4">
      <div className="flex flex-col md:flex-row items-center gap-8 max-w-6xl mx-auto">
        <div className="flex flex-col items-center md:items-start gap-6 md:w-1/2">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-center md:text-left text-gray-800 leading-tight">
            Create Realistic Mock Tweets in Seconds
          </h1>
          <h2 className="text-lg md:text-xl text-center md:text-left text-gray-600 max-w-xl">
            Design perfect, shareable mock posts for social media content, marketing visuals, or just for fun.
          </h2>
          <Link to='/generate' className="bg-[#1ea3f6] hover:bg-[#1890e0] transition-colors cursor-pointer text-white px-6 py-3 rounded-full text-lg font-medium shadow-md hover:shadow-lg transform hover:-translate-y-0.5">
            Start Creating - It's Free
          </Link>
        </div>
        <div className="mt-8 md:mt-0 md:w-1/2">
          <div className="relative">
            <div className="absolute -inset-1 bg-linear-to-r from-[#1ea3f6] to-purple-600 rounded-xl blur opacity-30"></div>
            <img 
              src={HomeImage} 
              alt="MockX Tweet Example" 
              className="relative object-cover w-full rounded-xl shadow-xl" 
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeHero