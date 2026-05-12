import { Link, useNavigate } from "react-router-dom"

function Login() {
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
      <div className="absolute pointer-events-none -z-10 w-[500px] h-[500px] bg-purple-500/30 rounded-full blur-[120px] opacity-70"></div>

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md backdrop-blur-2xl bg-white/10 border border-white/10 rounded-[32px] p-10 text-white shadow-2xl shadow-purple-500/10">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold text-center mb-3 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Login to continue your placement journey 🚀
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="email"
            required
            placeholder="Enter your email"
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all placeholder:text-gray-500"
          />

          <input
            type="password"
            required
            minLength={6}
            maxLength={15}
            placeholder="Enter your password"
            className="bg-black/20 border border-white/10 rounded-2xl px-5 py-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all placeholder:text-gray-500"
          />

          <button
            type="submit"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-[1.02] py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg shadow-purple-500/20"
          >
            Login
          </button>
        </form>

        {/* Signup Link */}
        <p className="text-center text-gray-400 mt-6">
          Don’t have an account?{" "}
          <Link
            to="/signup"
            className="text-purple-400 hover:text-purple-300 transition"
          >
            Sign up
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login