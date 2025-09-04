import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="page-card">
      <h1>Welcome to Quizzer</h1>
      <p>Test your knowledge with fun quizzes!</p>
      <Link to="/quiz">
        <button className="start-btn">Start Quiz</button>
      </Link>
    </div>
  );
}

export default HomePage;
