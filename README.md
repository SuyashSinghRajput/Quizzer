# Quizzer - React Quiz App

[Live Demo](https://SuyashSinghRajput.github.io/Quizzer/#/)

---

## Overview

**Quizzer** is a React-based quiz application built to practice front-end fundamentals, state management, and React component design. It allows users to take a multiple-choice quiz, track their score, and view a summary of results.  

This project also marks my **first experience deploying a React app on GitHub Pages**, learning how to handle routing, build processes, and static hosting.

---

## Features

### Core Features
- **Homepage:** Welcome screen with a "Start Quiz" button.
- **Quiz Page:**
  - Loads 5–10 multiple-choice questions from a local JSON file or Open Trivia DB API.
  - Shows one question at a time with 4 options.
  - Users must select an answer to proceed.
- **Score Tracking:** Tracks correct and incorrect answers.
- **Results Page:**
  - Displays the final score (e.g., “You scored 7/10”).
  - Shows which answers were correct/incorrect.
  - Allows restarting the quiz.

### Technical Highlights
- Built with **React functional components** using `useState` and `useEffect`.
- Uses **React Router (HashRouter)** for navigation between pages.
- Styled with CSS (responsive design for mobile and desktop).
- Proper state management to handle quiz flow: Question → Answer → Next → Results.
- Bonus features implemented:  
  - Progress indicator (“Question 3 of 10”).  
  - Restart quiz functionality.  
