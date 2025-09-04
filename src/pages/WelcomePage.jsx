// src/pages/WelcomePage.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function WelcomePage() {
  const navigate = useNavigate();

  // State for selected difficulty
  const [difficulty, setDifficulty] = useState("");

  // State for high scores loaded from localStorage
  const [highScores, setHighScores] = useState({});

  // Load high scores from localStorage on component mount
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("highScores")) || {};
    setHighScores(stored);
  }, []);

  // Handle starting the quiz
  const handleStart = () => {
    if (!difficulty) {
      alert("⚠️ Please select a difficulty level before starting!");
      return;
    }
    // Navigate to quiz page with difficulty passed via state
    navigate("/quiz", { state: { difficulty } });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-6">

      {/* Page Title */}
      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl font-extrabold mb-6 text-center drop-shadow-lg"
      >
        🎉 Welcome to the JavaScript Quiz!
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="text-lg md:text-xl mb-10 text-center text-gray-100 max-w-2xl"
      >
        Test your knowledge of JavaScript. Choose a difficulty and get started 🚀
      </motion.p>

      {/* Difficulty Selection Buttons */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 w-full max-w-3xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.6 }}
      >
        {["easy", "medium", "hard"].map((level) => (
          <motion.button
            key={level}
            whileHover={{
              scale: 1.1,
              boxShadow: "0px 0px 12px rgba(255,255,255,0.7)",
            }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setDifficulty(level)}
            className={`px-6 py-4 rounded-2xl font-semibold text-lg capitalize shadow-xl transition
              ${difficulty === level
                ? "bg-yellow-400 text-gray-900"
                : "bg-white/20 backdrop-blur-lg hover:bg-white/30"
              }`}
            aria-pressed={difficulty === level} // Accessibility: indicates button state
          >
            {level}{" "}
            {/* Show high score if available */}
            {highScores[level] !== undefined ? `(High: ${highScores[level]})` : ""}
          </motion.button>
        ))}
      </motion.div>

      {/* Start Quiz Button */}
      <motion.button
        whileHover={{
          scale: 1.15,
          boxShadow: "0px 0px 20px rgba(99,102,241,0.9)",
          backgroundColor: "#4f46e5",
        }}
        whileTap={{ scale: 0.9, rotate: "-2deg" }}
        transition={{ type: "spring", stiffness: 300 }}
        onClick={handleStart}
        className="relative px-10 py-5 bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 
                   text-white font-bold text-xl rounded-2xl shadow-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2"
        aria-label="Start Quiz"
      >
        <span className="relative z-10">🚀 Start Quiz</span>

        {/* Animated shine effect */}
        <motion.div
          className="absolute inset-0 bg-white opacity-20"
          initial={{ x: "-100%" }}
          animate={{ x: "100%" }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
        />
      </motion.button>
    </div>
  );
}
