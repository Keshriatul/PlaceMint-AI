function Stats() {
  return (
    <section id="about" className="scroll-mt-24 text-white px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">About PlaceMint AI</h2>

        <p className="text-gray-400 mt-4 max-w-3xl mx-auto">
          PlaceMint AI is your all-in-one placement preparation platform.
          Practice DSA, aptitude, and AI-powered mock interviews to become
          placement-ready with confidence.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
          <h3 className="text-4xl font-bold text-purple-400">500+</h3>
          <p className="text-gray-400 mt-3">DSA Questions</p>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
          <h3 className="text-4xl font-bold text-pink-400">100+</h3>
          <p className="text-gray-400 mt-3">Mock Interviews</p>
        </div>

        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 text-center">
          <h3 className="text-4xl font-bold text-cyan-400">24/7</h3>
          <p className="text-gray-400 mt-3">AI Guidance</p>
        </div>
      </div>
    </section>
  )
}

export default Stats