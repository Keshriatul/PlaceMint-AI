function Footer() {
  return (
    <footer className="border-t border-white/10 mt-20 px-8 py-10 text-white">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        <div>
          <h2 className="text-2xl font-bold text-purple-400">
            PlaceMint AI
          </h2>

          <p className="text-gray-400 mt-2">
            Crack placements smarter with AI.
          </p>
        </div>

        <ul className="flex gap-6 text-gray-400">
          <li className="hover:text-purple-400 cursor-pointer transition">
            Home
          </li>

          <li className="hover:text-purple-400 cursor-pointer transition">
            Features
          </li>

          <li className="hover:text-purple-400 cursor-pointer transition">
            Login
          </li>
        </ul>

      </div>

      <div className="text-center text-gray-500 mt-10 text-sm">
        © 2026 PlaceMint AI. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer