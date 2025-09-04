// src/pages/ResultsPage.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function ResultsPage() {
  const location = useLocation(); // To get passed state from QuizPage
  const navigate = useNavigate(); // To navigate between pages

  // Destructure quiz results from location state with default values
  const { correct = 0, wrong = 0, total = 1, answers = [] } = location.state || {};

  // Calculate percentage score
  const percentage = ((correct / total) * 100).toFixed(2);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-purple-500 to-indigo-600 text-white px-4">

      {/* Main results container */}
      <div className="bg-white text-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-4xl text-center">
        <h1 className="text-3xl font-bold mb-6">📊 Quiz Results</h1>

        {/* Score Circle */}
        <div className="flex justify-center mb-6">
          <div
            className="w-40 h-40 rounded-full border-8 border-indigo-500 flex flex-col items-center justify-center text-3xl font-bold text-indigo-600"
            role="img"
            aria-label={`You scored ${percentage} percent, ${correct} out of ${total}`}
          >
            {percentage}%
            <span className="text-sm text-gray-500 mt-2">
              You scored {correct}/{total}
            </span>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-6 mb-6">
          {/* Correct Answers */}
          <div
            className="bg-green-100 text-green-700 p-4 rounded-xl shadow-md"
            role="region"
            aria-label="Correct answers"
          >
            <h2 className="text-xl font-bold">{correct}</h2>
            <p>Correct</p>
          </div>

          {/* Wrong Answers */}
          <div
            className="bg-red-100 text-red-700 p-4 rounded-xl shadow-md"
            role="region"
            aria-label="Wrong answers"
          >
            <h2 className="text-xl font-bold">{wrong}</h2>
            <p>Wrong</p>
          </div>

          {/* Total Questions */}
          <div
            className="bg-yellow-100 text-yellow-700 p-4 rounded-xl shadow-md"
            role="region"
            aria-label="Total questions"
          >
            <h2 className="text-xl font-bold">{total}</h2>
            <p>Total</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col md:flex-row justify-center gap-4">
          {/* Restart Quiz */}
          <button
            onClick={() => navigate("/")}
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-700 transition transform focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
          >
            🔄 Restart Quiz
          </button>

          {/* Check Detailed Answers */}
          <button
            onClick={() => navigate("/answers", { state: { answers } })}
            className="px-6 py-3 bg-yellow-500 text-white font-semibold rounded-xl shadow-lg hover:bg-yellow-600 transition transform focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
          >
            ✅ Check Your Answers
          </button>
        </div>
      </div>
    </div>
  );
}
