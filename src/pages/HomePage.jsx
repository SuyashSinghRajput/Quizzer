function HomePage() {
  return (
    <div className="page-card">
      <h1>Welcome to Quizzer</h1>
      <p>Test your knowledge with fun quizzes!</p>
      <a href="/quiz">
        <button className="start-btn">Start Quiz</button>
      </a>
    </div>
  );
}

export default HomePage;
