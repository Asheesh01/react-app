import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import QuizPage from "./pages/QuizPage";
import ResultsPage from "./pages/ResultsPage";
import WelcomePage from "./pages/WelcomePage";
import AnswersPage from "./pages/AnswersPage"; // ⬅ extra page for answers review

export default function App() {
  const [questions, setQuestions] = useState(null);
  const [userAnswers, setUserAnswers] = useState([]);

  useEffect(() => {
    fetch("/questions.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data)) // data is { easy: [...], medium: [...], hard: [...] }
      .catch(() => setQuestions(null));
  }, []);

  if (!questions) return <p className="p-4">Loading questions...</p>;

  return (
    <Routes>
      <Route path="/" element={<WelcomePage />} />
      <Route
        path="/quiz"
        element={<QuizPage questions={questions} setUserAnswers={setUserAnswers} />}
      />
      <Route
        path="/results"
        element={<ResultsPage questions={questions} userAnswers={userAnswers} />}
      />
      <Route path="/answers" element={<AnswersPage />} />
    </Routes>
  );
}
