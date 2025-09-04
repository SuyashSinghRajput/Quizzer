import { useNavigate } from "react-router-dom";
import "../styles/results.css";

function ResultPage() {
  const navigate = useNavigate();
  const answers = JSON.parse(localStorage.getItem("quizAnswers")) || [];

  const score = answers.filter(a => a.selected === a.correct).length;

  return (
    <div className="results-container">
      <h2>Quiz Results</h2>
      <p className="score">
        You scored {score} out of {answers.length}
      </p>

      <ul className="results-list">
        {answers.map((a, i) => (
          <li key={i} className={a.selected === a.correct ? "correct" : "incorrect"}>
            <p><strong>Q{i + 1}:</strong> {a.question}</p>
            <p>Your Answer: {a.selected}</p>
            <p>Correct Answer: {a.correct}</p>
          </li>
        ))}
      </ul>

      <button onClick={() => navigate("/")}>Restart Quiz</button>
    </div>
  );
}

export default ResultPage;
