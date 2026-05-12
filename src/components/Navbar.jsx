import { Link } from "react-router-dom"
import { User } from "lucide-react"

function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 text-white">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-purple-500">
        PlaceMint AI
      </h1>

      {/* Navigation */}
      <ul className="flex gap-6 items-center">
        <li>
          <a href="#home" className="hover:text-purple-400 transition">
            Home
          </a>
        </li>

        <li>
          <a href="#features" className="hover:text-purple-400 transition">
            Features
          </a>
        </li>

        <li>
          <a href="#about" className="hover:text-purple-400 transition">
            About
          </a>
        </li>

        {/* Profile Icon */}
        <li>
          <Link
            to="/profile"
            className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition"
          >
            <User size={20} />
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar