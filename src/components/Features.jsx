import { Brain, Code2, Sparkles } from "lucide-react"

function Features() {
  return (
    <section id="features" className="text-white px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">Powerful Features</h2>

        <p className="text-gray-400 mt-4">
          Everything you need to crack placements.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* DSA Practice */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:scale-105 hover:border-purple-500/40 transition-all duration-300 shadow-lg shadow-purple-500/10">
          <div className="flex items-center gap-3 mb-4">
            <Code2 className="text-purple-400" size={32} />

            <h3 className="text-2xl font-semibold text-purple-400">
              DSA Practice
            </h3>
          </div>

          <p className="text-gray-400">
            Solve coding problems and prepare for technical interviews.
          </p>
        </div>

        {/* Aptitude Prep */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:scale-105 hover:border-purple-500/40 transition-all duration-300 shadow-lg shadow-purple-500/10">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="text-purple-400" size={32} />

            <h3 className="text-2xl font-semibold text-purple-400">
              Aptitude Prep
            </h3>
          </div>

          <p className="text-gray-400">
            Practice quantitative, logical, and verbal aptitude questions.
          </p>
        </div>

        {/* AI Interviews */}
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:scale-105 hover:border-purple-500/40 transition-all duration-300 shadow-lg shadow-purple-500/10">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="text-purple-400" size={32} />

            <h3 className="text-2xl font-semibold text-purple-400">
              AI Interviews
            </h3>
          </div>

          <p className="text-gray-400">
            Experience AI-powered mock interviews with instant feedback.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Features