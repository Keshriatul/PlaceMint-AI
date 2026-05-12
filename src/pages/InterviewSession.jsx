import { useState } from "react"
import Sidebar from "../components/Sidebar"

function InterviewSession() {
  const questions = [
    "Tell me about yourself.",
    "What are your strengths?",
    "Explain the difference between ArrayList and LinkedList.",
    "What is polymorphism in Java?",
    "Why should we hire you?"
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState("")

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setAnswer("")
    } else {
      alert("Interview completed successfully! 🎉")
    }
  }

  return (
    <div className="flex min-h-screen bg-black text-white">
      <Sidebar />

      <div className="flex-1 px-8 py-8 bg-gradient-to-br from-black via-[#090014] to-black">
        <h1 className="text-4xl font-bold mb-3">AI Interview Session</h1>

        <p className="text-gray-400 mb-8">
          Answer the following interview question.
        </p>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
          <h2 className="text-2xl font-semibold mb-6">
            Question {currentIndex + 1} of {questions.length}
          </h2>

          <p className="text-xl text-purple-300 mb-6">
            {questions[currentIndex]}
          </p>

          <textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer here..."
            rows="8"
            className="w-full bg-black/20 border border-white/10 rounded-2xl p-4 outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 resize-none"
          />

          <button
            onClick={handleNext}
            className="mt-6 bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
          >
            {currentIndex === questions.length - 1
              ? "Finish Interview"
              : "Next Question"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default InterviewSession