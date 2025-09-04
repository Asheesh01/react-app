import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import Timer from "../components/Timer";

export default function QuizPage({ questions }) {
  // State to track current question index
  const [currentIndex, setCurrentIndex] = useState(0);
  // State to store user answers for all questions
  const [answers, setAnswers] = useState([]);
  // State to track selected option for current question
  const [selectedOption, setSelectedOption] = useState(null);
  // Trigger to reset timer for each question
  const [resetTimer, setResetTimer] = useState(0);

  const navigate = useNavigate();
  const location = useLocation();
  const { difficulty = "easy" } = location.state || {}; // Difficulty selected in WelcomePage

  // Get questions for the selected difficulty
  const questionsData = questions[difficulty] || [];
  if (!questionsData.length) return <div>⚠️ No questions found</div>;

  const currentQuestion = questionsData[currentIndex];
  const progressPercent = ((currentIndex + 1) / questionsData.length) * 100;

  // Handle selecting an option
  const handleSelect = (option) => setSelectedOption(option);

  // Move to next question or submit if last question
  const moveNext = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = selectedOption; // Save current selection
    setAnswers(updatedAnswers);

    if (currentIndex < questionsData.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(updatedAnswers[currentIndex + 1] || null); // Restore previous selection if any
      setResetTimer((r) => r + 1); // Reset timer for new question
    } else {
      handleSubmit(updatedAnswers); // Submit if last question
    }
  };

  // Handlers for navigation buttons
  const handleNext = () => { if (!selectedOption) return; moveNext(); };
  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedOption(answers[currentIndex - 1] || null);
      setResetTimer((r) => r + 1);
    }
  };
  const handleClear = () => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = null; // Clear selection for current question
    setAnswers(updatedAnswers);
    setSelectedOption(null);
  };

  // Submit quiz and navigate to ResultsPage
  const handleSubmit = (finalAnswers) => {
    let correct = 0;
    const detailedAnswers = questionsData.map((q, i) => {
      const isCorrect = finalAnswers[i] === q.correctAnswer;
      if (isCorrect) correct++;
      return {
        question: q.question,
        selectedAnswer: finalAnswers[i],
        correctAnswer: q.correctAnswer,
        isCorrect,
      };
    });

    // Store high score per difficulty in localStorage
    const highScores = JSON.parse(localStorage.getItem("highScores")) || {};
    if (!highScores[difficulty] || correct > highScores[difficulty]) {
      highScores[difficulty] = correct;
      localStorage.setItem("highScores", JSON.stringify(highScores));
    }

    // Navigate to results page with score and answers
    navigate("/results", {
      state: { correct, total: questionsData.length, answers: detailedAnswers, difficulty },
    });
  };

  // Auto-move to next question when timer expires
  const handleTimeout = () => moveNext();

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 px-4">
      <div className="w-full max-w-2xl bg-white shadow-xl rounded-xl p-6">

        {/* Progress Bar */}
        <div className="w-full bg-gray-300 rounded-full h-3 mb-4 overflow-hidden">
          <div
            className="bg-blue-500 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Question Header with Timer */}
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-semibold text-gray-700">
            Question {currentIndex + 1} of {questionsData.length} ({difficulty.toUpperCase()})
          </h3>
          <Timer duration={30} onTimeout={handleTimeout} resetTrigger={resetTimer} />
        </div>

        {/* Fade-in Question with ARIA & keyboard accessibility */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 p-6 border rounded-xl shadow-md bg-gray-50 text-center"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-4">{currentQuestion.question}</h2>
          <div
            role="radiogroup"
            aria-label={`Question ${currentIndex + 1} options`}
            className="space-y-3 text-left"
          >
            {currentQuestion.options.map((option, idx) => (
              <motion.label
                key={idx}
                role="radio"
                aria-checked={selectedOption === option}
                tabIndex={0}
                className={`block p-3 border rounded-lg cursor-pointer transition
                  ${selectedOption === option ? "bg-blue-100 border-blue-400" : "bg-white hover:bg-gray-100"}
                  focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2`}
                onClick={() => handleSelect(option)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    handleSelect(option);
                  }
                }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <input
                  type="radio"
                  name={`question-${currentIndex}`}
                  value={option}
                  checked={selectedOption === option}
                  onChange={() => handleSelect(option)}
                  className="mr-2"
                />
                {option}
              </motion.label>
            ))}
          </div>
        </motion.div>

        {/* Navigation Buttons */}
        <div className="flex justify-between items-center mt-6 space-x-2">
          <motion.button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="px-6 py-3 bg-gray-400 text-white text-lg font-medium rounded-lg shadow-md disabled:opacity-50 hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Previous
          </motion.button>
          <motion.button
            onClick={handleClear}
            disabled={selectedOption === null}
            className="px-6 py-3 bg-yellow-500 text-white text-lg font-medium rounded-lg shadow-md hover:bg-yellow-600 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-offset-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Clear Choice
          </motion.button>
          <motion.button
            onClick={handleNext}
            disabled={!selectedOption}
            className="px-6 py-3 bg-blue-500 text-white text-lg font-medium rounded-lg shadow-md hover:bg-blue-600 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {currentIndex === questionsData.length - 1 ? "Submit" : "Next"}
          </motion.button>
        </div>
      </div>
    </div>
  );
}
