// src/pages/AnswerReview.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function AnswerReview() {
  const { state } = useLocation(); // Get passed state from Results page
  const navigate = useNavigate();

  // Handle case where no answers are available
  if (!state?.answers) return <p className="text-center mt-10">No answers found.</p>;

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-300 to-indigo-300 px-4">
      <div className="bg-white shadow-2xl rounded-xl p-6 w-full max-w-3xl h-[80vh] overflow-y-auto">

        {/* Page Title */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-2xl font-bold text-center mb-6"
        >
          📝 Answer Review
        </motion.h2>

        {/* List of Questions & Answers */}
        <div className="space-y-4">
          {state.answers.map((ans, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="border rounded-lg p-4 bg-gray-50 shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
              tabIndex={0} // Make each review block focusable for keyboard users
              aria-label={`Question ${i + 1} review`}
            >
              <p className="font-semibold mb-2">Q{i + 1}: {ans.question}</p>
              <p
                className={`mb-1 ${ans.isCorrect ? "text-green-600" : "text-red-600"}`}
              >
                Your Answer: {ans.selectedAnswer || "Not answered"}
              </p>
              <p className="text-blue-600">Correct Answer: {ans.correctAnswer}</p>
            </motion.div>
          ))}
        </div>

        {/* Back Button */}
        <div className="text-center mt-6">
          <motion.button
            onClick={() => navigate("/results", { state })}
            whileHover={{ scale: 1.05, boxShadow: "0px 0px 12px rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-500 text-white py-3 px-6 rounded-lg font-bold hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            aria-label="Back to Results"
          >
            ⬅ Back to Results
          </motion.button>
        </div>
      </div>
    </div>
  );
}
