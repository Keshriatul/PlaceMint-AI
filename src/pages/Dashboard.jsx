import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

import { Code2, Brain, Sparkles, BarChart3, Trophy, Bell } from "lucide-react";

function Dashboard() {
  return (
    <div className="flex bg-black text-white min-h-screen">
      <Sidebar />

      <div className="flex-1 px-6 py-6 bg-gradient-to-br from-black via-[#090014] to-black">
        {/* Top Bar */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-extrabold leading-tight">
              Welcome Back,{" "}
              <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                ATUL KESHRI!
              </span>
              👋
            </h1>

            <p className="text-gray-400 mt-2 text-base">
              Continue your placement preparation journey.
            </p>
          </div>

          <div className="flex items-center gap-5">
            {/* <Bell className="text-white cursor-pointer" size={22} /> */}

            {/* <div className="flex items-center gap-3"> */}
            {/* <div className="w-10 h-10 rounded-full bg-purple-700 flex items-center justify-center font-bold"> */}
            {/* S */}
            {/* </div> */}

            {/* <div> */}
            {/* <h3 className="font-semibold text-sm"> */}
            {/* Shivam Verma */}
            {/* </h3> */}
            {/* </div> */}
            {/* </div> */}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-purple-600 flex items-center justify-center mb-5">
              <Code2 size={28} />
            </div>

            <h2 className="text-4xl font-bold text-purple-400">120</h2>

            <p className="text-gray-400 mt-2">DSA Questions Solved</p>

            <p className="text-green-400 mt-2 text-sm">Keep it up!</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-pink-600 flex items-center justify-center mb-5">
              <Sparkles size={28} />
            </div>

            <h2 className="text-4xl font-bold text-pink-400">15</h2>

            <p className="text-gray-400 mt-2">Mock Interviews</p>

            <p className="text-green-400 mt-2 text-sm">
              You're getting better!
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl hover:-translate-y-2 transition-all duration-300">
            <div className="w-14 h-14 rounded-full bg-cyan-600 flex items-center justify-center mb-5">
              <Trophy size={28} />
            </div>

            <h2 className="text-4xl font-bold text-cyan-400">85%</h2>

            <p className="text-gray-400 mt-2">Placement Readiness</p>

            <p className="text-green-400 mt-2 text-sm">Almost there!</p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Actions */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <h2 className="text-2xl font-bold mb-6">Quick Actions</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Link to="/dsa">
                <div className="bg-black/20 border border-white/10 rounded-2xl p-5 hover:bg-white/5 transition cursor-pointer">
                  <Code2 className="text-purple-400 mb-4" size={34} />

                  <h3 className="text-xl font-semibold mb-2">
                    Start DSA Practice
                  </h3>

                  <p className="text-gray-400">
                    Solve curated coding questions
                  </p>
                </div>
              </Link>

              <Link to="/ai-interview">
                <div className="bg-black/20 border border-white/10 rounded-2xl p-5 hover:bg-white/5 transition cursor-pointer">
                  <Sparkles className="text-pink-400 mb-4" size={30} />

                  <h3 className="text-lg font-semibold mb-2">
                    AI Mock Interview
                  </h3>

                  <p className="text-gray-400 text-sm">
                    Practice with AI interviewer
                  </p>
                </div>
              </Link>

              <Link to="/aptitude">
                <div className="bg-black/20 border border-white/10 rounded-2xl p-5 hover:bg-white/5 transition cursor-pointer">
                  <Brain className="text-cyan-400 mb-4" size={34} />

                  <h3 className="text-xl font-semibold mb-2">
                    Aptitude Practice
                  </h3>

                  <p className="text-gray-400">Sharpen your logical skills</p>
                </div>
              </Link>

              <div className="bg-black/20 border border-white/10 rounded-2xl p-5 hover:bg-white/5 transition cursor-pointer">
                <BarChart3 className="text-green-400 mb-3" size={30} />

                <h3 className="text-lg font-semibold mb-2">View Progress</h3>

                <p className="text-gray-400 text-sm">Track your performance</p>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Recent Activity</h2>

              <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-xl text-sm transition">
                View All
              </button>
            </div>

            <div className="flex flex-col gap-5">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-semibold">Solved Array - Two Sum</h3>

                  <p className="text-gray-400 text-sm">DSA Practice</p>
                </div>

                <span className="text-gray-500 text-sm">2h ago</span>
              </div>

              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-semibold">Completed Mock Interview</h3>

                  <p className="text-gray-400 text-sm">
                    Frontend Developer Mock
                  </p>
                </div>

                <span className="text-gray-500 text-sm">1d ago</span>
              </div>

              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-semibold">Solved Profit & Loss</h3>

                  <p className="text-gray-400 text-sm">Aptitude Practice</p>
                </div>

                <span className="text-gray-500 text-sm">2d ago</span>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">Achieved 85% Readiness</h3>

                  <p className="text-gray-400 text-sm">Keep going!</p>
                </div>

                <span className="text-gray-500 text-sm">3d ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Motivation Card */}
        <div className="mt-8 bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-5">
          <div>
            <h2 className="text-2xl font-bold mb-2">
              Consistency is the key to success! 🔑
            </h2>

            <p className="text-gray-400">
              Keep practicing daily and achieve your dream placement.
            </p>
          </div>

          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 transition-all duration-300 px-7 py-3 rounded-2xl font-semibold">
            Let's Practice →
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
