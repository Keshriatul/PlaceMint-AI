function Hero() {
  return (
    <section
      id="home"
      className="text-white flex flex-col items-center justify-center text-center h-[85vh] px-6"
    >
      <div className="mb-6 px-4 py-2 rounded-full border border-purple-500/30 bg-white/5 backdrop-blur-md text-sm text-purple-300">
        ✨ AI Powered Placement Platform
      </div>

      <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight tracking-tight">
        Ace Your Placements <br />
        with{" "}
        <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          AI
        </span>
      </h1>

      <p className="text-gray-400 mt-6 text-lg max-w-2xl">
        Practice DSA, aptitude, and mock interviews on one smart platform.
      </p>

      <div className="mt-8 flex gap-4">
        <button className="bg-purple-600 hover:bg-purple-700 hover:scale-105 px-7 py-3 rounded-2xl font-semibold transition duration-300 shadow-lg shadow-purple-500/20">
          Start Practicing
        </button>

        <button className="border border-purple-500 hover:bg-purple-500/10 hover:scale-105 px-7 py-3 rounded-2xl font-semibold transition duration-300">
          AI Mock Interview
        </button>
      </div>
    </section>
  )
}

export default Hero