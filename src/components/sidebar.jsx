import { Link } from "react-router-dom";
import { Code2, Brain, Sparkles, User, LogOut } from "lucide-react";

function Sidebar() {
  return (
    <div className="w-72 h-screen sticky top-0 overflow-y-auto border-r border-white/10 bg-white/5 backdrop-blur-xl p-6 text-white flex flex-col">
      {/* Logo Section */}
      <Link to="/dashboard" className="mb-12">
        <div className="flex items-center gap-3">
          {/* Logo Icon */}
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
            <span className="text-xl font-bold">P</span>
          </div>

          {/* Brand Name */}
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
              PlaceMint AI
            </h1>
            <p className="text-xs text-gray-400">Crack placements smarter</p>
          </div>
        </div>
      </Link>

      {/* Navigation Menu */}
      <div className="flex-1 flex flex-col gap-3">
        {/* DSA Practice */}
        <Link to="/dsa">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/5 transition cursor-pointer">
            <Code2 size={22} />
            <span>DSA Practice</span>
          </div>
        </Link>

        {/* Aptitude */}
        <Link to="/aptitude">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/5 transition cursor-pointer">
            <Brain size={22} />
            <span>Aptitude</span>
          </div>
        </Link>

        {/* AI Interview */}
        <Link to="/ai-interview">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/5 transition cursor-pointer">
            <Sparkles size={22} />
            <span>AI Interview</span>
          </div>
        </Link>

        {/* Profile */}
        <Link to="/profile">
          <div className="flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-white/5 transition cursor-pointer">
            <User size={22} />
            <span>Profile</span>
          </div>
        </Link>
      </div>

      {/* Logout Button */}
      <div className="pt-6">
  <Link to="/login">
    <div className="flex items-center gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-500/10 transition cursor-pointer">
      <LogOut size={22} />
      <span>Logout</span>
    </div>
  </Link>
</div>
      
      
      
      
      
    </div>
  );
}

export default Sidebar;
