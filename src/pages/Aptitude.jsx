import Sidebar from "../components/Sidebar";

function Aptitude() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 px-8 py-8 bg-gradient-to-br from-black via-[#090014] to-black">
        <div className="mb-10">
          <h1 className="text-5xl font-bold mb-3">Aptitude Practice</h1>

          <p className="text-gray-400 text-lg">
            Improve your quantitative and logical reasoning skills.
          </p>
        </div>

        {/* Aptitude Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">Percentage Problems</h2>

            <p className="text-gray-400 mb-6">
              Practice percentage increase, decrease, and profit-loss questions.
            </p>

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Start Practice
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">Time & Work</h2>

            <p className="text-gray-400 mb-6">
              Solve problems related to work efficiency and time calculation.
            </p>

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Start Practice
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">Probability</h2>

            <p className="text-gray-400 mb-6">
              Learn probability concepts and solve aptitude-based questions.
            </p>

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Start Practice
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-semibold mb-4">Number Series</h2>

            <p className="text-gray-400 mb-6">
              Improve logical reasoning by solving number sequence questions.
            </p>

            <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Start Practice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Aptitude;
