import { Link, useNavigate } from "react-router-dom"

function Signup() {
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()

    // Save login state
    localStorage.setItem("isLoggedIn", "true")

    // Redirect to dashboard
    navigate("/dashboard")
  }

  return (
    <div className="relative overflow-hidden min-h-screen flex items-center justify-center px-6">
      {/* Background Glow */}
      <div className="absolute pointer-events-none -z-10 w-[500px] h-[500px] bg-pink-500/30 rounded-full blur-[120px] opacity-70"></div>

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/10 rounded-[32px] p-10 text-white shadow-2xl shadow-pink-500/10">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center mb-3 bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent">
          Create Account
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Start your AI-powered placement journey 🚀
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="relative z-20 flex flex-col gap-5"
        >
          <input
            type="text"
            required
            placeholder="Enter your name"
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all placeholder:text-gray-500"
          />

          <input
            type="email"
            required
            placeholder="Enter your email"
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all placeholder:text-gray-500"
          />

          <input
            type="password"
            required
            placeholder="Create password"
            minLength={6}
            maxLength={15}
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all placeholder:text-gray-500"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:scale-[1.02] py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-pink-500/20"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <p className="text-center text-gray-400 mt-6">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-pink-400 hover:text-pink-300 transition"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup