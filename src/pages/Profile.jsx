import Sidebar from "../components/Sidebar";
import { User, Mail, Trophy, Target } from "lucide-react";

function Profile() {
  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 px-8 py-8 bg-gradient-to-br from-black via-[#090014] to-black">
        {/* Header */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl mb-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-4xl font-bold">
              A
            </div>

            <div>
              <h1 className="text-4xl font-bold">Atul Keshri</h1>

              <p className="text-gray-400 mt-2">Aspiring Software Engineer</p>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl flex items-center gap-4">
            <Mail className="text-purple-400" size={28} />
            <div>
              <p className="text-gray-400 text-sm">Email</p>
              <p className="font-semibold">atul@example.com</p>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl flex items-center gap-4">
            <Target className="text-cyan-400" size={28} />
            <div>
              <p className="text-gray-400 text-sm">Target</p>
              <p className="font-semibold">Product-Based Companies</p>
            </div>
          </div>
        </div>

        {/* Progress Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl text-center">
            <h2 className="text-4xl font-bold text-purple-400">120</h2>
            <p className="text-gray-400 mt-2">DSA Solved</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl text-center">
            <h2 className="text-4xl font-bold text-pink-400">15</h2>
            <p className="text-gray-400 mt-2">Mock Interviews</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl text-center">
            <h2 className="text-4xl font-bold text-yellow-400">5</h2>
            <p className="text-gray-400 mt-2">Achievements</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
