const HomeSteps = () => {
  return (
    <section className="py-16 px-4 bg-linear-to-br from-blue-50 to-white" id="how">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">Get Your Mock Tweet in 3 Easy Steps</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card text-center flex flex-1 gap-4 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold text-[#1ea3f6]">1</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Customize Profile</h3>
            <p className="text-gray-600">Set up the profile picture, name, handle and verification status</p>
          </div>
          <div className="card text-center flex flex-1 gap-4 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold text-[#1ea3f6]">2</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Write Your Tweet</h3>
            <p className="text-gray-600">Craft your message, add images and see a live preview</p>
          </div>
          <div className="card text-center flex flex-1 gap-4 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-xl font-bold text-[#1ea3f6]">3</span>
            </div>
            <h3 className="text-xl font-bold text-gray-800">Download Image</h3>
            <p className="text-gray-600">Export your final design as a high resolution image with one click</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HomeSteps