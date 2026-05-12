import Sidebar from "../components/Sidebar"

function DSA() {
  return (
    <div className="flex min-h-screen bg-black text-white">

      <Sidebar />

      <div className="flex-1 px-8 py-8 bg-gradient-to-br from-black via-[#090014] to-black">

        <div className="mb-10">

          <h1 className="text-5xl font-bold mb-3">
            DSA Practice
          </h1>

          <p className="text-gray-400 text-lg">
            Solve coding questions and improve problem solving skills.
          </p>

        </div>

        {/* Question Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Card 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-semibold">
                Two Sum
              </h2>

              <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
                Easy
              </span>

            </div>

            <p className="text-gray-400 mb-6">
              Find two numbers that add up to a target.
            </p>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Solve Problem
            </button>

          </div>

          {/* Card 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-semibold">
                Binary Search
              </h2>

              <span className="bg-yellow-500/20 text-yellow-400 px-4 py-1 rounded-full text-sm">
                Medium
              </span>

            </div>

            <p className="text-gray-400 mb-6">
              Search efficiently in sorted arrays.
            </p>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Solve Problem
            </button>

          </div>

          {/* Card 3 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-semibold">
                Merge Intervals
              </h2>

              <span className="bg-red-500/20 text-red-400 px-4 py-1 rounded-full text-sm">
                Hard
              </span>

            </div>

            <p className="text-gray-400 mb-6">
              Merge overlapping intervals efficiently.
            </p>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Solve Problem
            </button>

          </div>

          {/* Card 4 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">

            <div className="flex justify-between items-center mb-5">

              <h2 className="text-2xl font-semibold">
                Linked List Cycle
              </h2>

              <span className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm">
                Easy
              </span>

            </div>

            <p className="text-gray-400 mb-6">
              Detect cycle in linked list using fast-slow pointers.
            </p>

            <button className="bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300">
              Solve Problem
            </button>

          </div>

        </div>

      </div>

    </div>
  )
}

export default DSA