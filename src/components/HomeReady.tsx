const HomeReady = () => {
  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col gap-6 items-center bg-linear-to-r from-[#1ea3f6] to-[#60b7ed] rounded-2xl py-12 px-6 md:px-16 text-white shadow-xl">
          <h2 className="text-2xl md:text-3xl font-bold text-center">Ready to create your first post?</h2>
          <p className="max-w-md text-center text-white/90 text-lg">Unleash your creativity and start designing your mock tweet in seconds. No sign-up required!</p>
          <a href="/generate" className="bg-white text-[#1ea3f6] hover:bg-blue-50 transition-colors px-8 py-3 rounded-full font-medium text-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5">Create a Post Now</a>
        </div>
      </div>
    </section>
  )
}

export default HomeReady