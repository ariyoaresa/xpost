const Footer = () => {
  return (
    <footer className="bg-gray-50 py-8 px-4 mt-12">
      <div className="container mx-auto max-w-6xl">
        <hr className="border-gray-200 mb-8" />
        <div className="flex flex-col md:flex-row md:justify-between items-center gap-4">
          <div className="flex items-center">
            <span className="text-xl font-bold text-[#1ea3f6] mr-2">MockX</span>
            <p className="text-gray-600">&copy; {new Date().getFullYear()} All Rights Reserved</p>
          </div>
          <div>
            <ul className="flex gap-6 flex-wrap justify-center">
              <li><a href="#" className="text-gray-600 hover:text-[#1ea3f6] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#1ea3f6] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 hover:text-[#1ea3f6] transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer