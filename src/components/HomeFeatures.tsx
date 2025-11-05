const HomeFeatures = () => {
  return (
    <section className="py-16 px-4" id="features">
      <div className="flex flex-col items-center gap-6 mb-12">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold max-w-2xl text-center text-gray-800">All The Features You Need</h2>
        <p className="text-base md:text-lg font-normal leading-relaxed max-w-[720px] text-gray-600 text-center">
          Our tool is packed with features to make your mock posts look authentic and professional.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        <div className="card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1ea3f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold leading-tight text-gray-800">Custom Profiles</h3>
            <p className="text-sm font-normal leading-relaxed text-gray-600">Easily customize the user name, handle, and profile picture.</p>
        </div>
        <div className="card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1ea3f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold leading-tight text-gray-800">Media Support</h3>
            <p className="text-sm font-normal leading-relaxed text-gray-600">Add images, videos, and GIFs to your mock posts.</p>
        </div>
        <div className="card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1ea3f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold leading-tight text-gray-800">Custom Dates</h3>
            <p className="text-sm font-normal leading-relaxed text-gray-600">Set any date and time for your posts to appear.</p>
        </div>
        <div className="card flex flex-1 gap-3 rounded-xl border border-gray-200 bg-white p-6 flex-col hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#1ea3f6]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
            </div>
            <h3 className="text-lg font-bold leading-tight text-gray-800">Easy Export</h3>
            <p className="text-sm font-normal leading-relaxed text-gray-600">Download your mock posts as images to share anywhere.</p>
        </div>
      </div>
    </section>
  )
}

export default HomeFeatures