import Sidebar from "../components/Sidebar"
import { Link } from "react-router-dom"

function AIInterview() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 px-8 py-8 bg-gradient-to-br from-black via-[#090014] to-black">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">
            AI Mock Interview
          </h1>

          <p className="text-gray-400 text-lg">
            Practice interviews with AI and boost your confidence.
          </p>
        </div>

        {/* Interview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Frontend Developer */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Frontend Developer
            </h2>

            <p className="text-gray-400 mb-6">
              Practice React, JavaScript, and frontend interview questions.
            </p>

            <Link to="/interview-session">
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
                Start Interview
              </button>
            </Link>
          </div>

          {/* Java Developer */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">
              Java Developer
            </h2>

            <p className="text-gray-400 mb-6">
              Solve Java, OOPs, DBMS, and backend interview rounds.
            </p>

            <Link to="/interview-session">
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
                Start Interview
              </button>
            </Link>
          </div>

          {/* DSA Round */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">
              DSA Round
            </h2>

            <p className="text-gray-400 mb-6">
              Practice coding interview rounds with AI-generated questions.
            </p>

            <Link to="/interview-session">
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
                Start Interview
              </button>
            </Link>
          </div>

          {/* HR Interview */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">
              HR Interview
            </h2>

            <p className="text-gray-400 mb-6">
              Improve communication and behavioral interview skills.
            </p>

            <Link to="/interview-session">
              <button className="bg-gradient-to-r from-pink-500 to-purple-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
                Start Interview
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIInterview