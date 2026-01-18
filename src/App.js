import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "Which CSS property changes text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    correctAnswer: 2
  },
  {
    question: "Which hook is used for state in React?",
    options: ["useEffect", "useRef", "useState", "useMemo"],
    correctAnswer: 2
  },
  {
    question: "Which symbol is used for id selector in CSS?",
    options: [".", "#", "*", "&"],
    correctAnswer: 1
  },
  {
    question: "Which method converts JSON to object?",
    options: ["JSON.stringify()", "JSON.parse()", "parseJSON()", "toObject()"],
    correctAnswer: 1
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setScore(0);
    setShowResult(false);
  };

  return (
    <div className="app">
      <div className="quiz-card">
        <h1 className="title">Quiz App</h1>

        {showResult ? (
          <div className="result">
            <h2>Quiz Completed 🎉</h2>
            <p>
              Your Score: <span>{score}</span> / {questions.length}
            </p>
            <button className="btn" onClick={handleRestart}>
              Restart Quiz
            </button>
          </div>
        ) : (
          <>
            <div className="progress">
              Question {currentQuestion + 1} of {questions.length}
            </div>

            <h2 className="question">
              {questions[currentQuestion].question}
            </h2>

            <div className="options">
              {questions[currentQuestion].options.map((option, index) => (
                <label
                  key={index}
                  className={`option ${
                    selectedOption === index ? "selected" : ""
                  }`}
                >
                  <input
                    type="radio"
                    name="option"
                    checked={selectedOption === index}
                    onChange={() => setSelectedOption(index)}
                  />
                  {option}
                </label>
              ))}
            </div>

            <button
              className="btn"
              onClick={handleNext}
              disabled={selectedOption === null}
            >
              {currentQuestion === questions.length - 1
                ? "Finish Quiz"
                : "Next"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;
