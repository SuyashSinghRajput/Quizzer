import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import questionsData from "../data/questions.json";
import "../styles/quiz.css";

export default function QuizPage() {
  const navigate = useNavigate();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selected, setSelected] = useState(null);
  const [locked, setLocked] = useState(false);

  const q = questionsData[currentQ];

  function onSelect(opt) {
    if (locked) return;
    setSelected(opt);
  }

  function lockAndNext() {
    if (selected === null) return;
    const nextAnswers = [...answers, { question: q.question, selected, correct: q.correct_answer }];
    setAnswers(nextAnswers);
    setLocked(true);
    // short delay so user sees the selected style
    setTimeout(() => {
      if (currentQ + 1 < questionsData.length) {
        setCurrentQ(currentQ + 1);
        setSelected(null);
        setLocked(false);
      } else {
        localStorage.setItem("quizAnswers", JSON.stringify(nextAnswers));
        navigate("/results");
      }
    }, 250);
  }

  function handleSkip() {
    if (locked) return;
    const nextAnswers = [...answers, { question: q.question, selected: null, correct: q.correct_answer }];
    if (currentQ + 1 < questionsData.length) {
      setAnswers(nextAnswers);
      setCurrentQ(c => c + 1);
      setSelected(null);
    } else {
      localStorage.setItem("quizAnswers", JSON.stringify(nextAnswers));
      navigate("/results");
    }
  }

  function goPrev() {
    if (currentQ === 0) return;
    // remove last saved answer if user goes back
    const trimmed = answers.slice(0, currentQ - 0);
    setAnswers(trimmed);
    setCurrentQ(c => c - 1);
    setSelected(null);
    setLocked(false);
  }

  return (
    <div className="quiz-container">
      <h2>Question {currentQ + 1} of {questionsData.length}</h2>
      <div className="question">{q.question}</div>

      <ul className="options" role="list">
        {q.options.map((opt, idx) => (
          <li key={idx}>
            <label className={`option-label ${selected === opt ? "selected" : ""}`}>
              <input
                type="radio"
                name={`q-${currentQ}`}
                value={opt}
                checked={selected === opt}
                onChange={() => onSelect(opt)}
                aria-checked={selected === opt}
              />
              <span className="custom-radio" aria-hidden="true" />
              <span className="option-text">{opt}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="controls">
        <button className="btn" onClick={goPrev} disabled={currentQ === 0}>Previous</button>
        <button className="btn" onClick={handleSkip} disabled={locked}>Skip</button>
        <button className="btn primary" onClick={lockAndNext} disabled={selected === null && !locked}>
          {currentQ + 1 === questionsData.length ? "Finish" : "Next"}
        </button>
      </div>
    </div>
  );
}
