

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answerButtons");
const nextBtn = document.getElementById("nextBtn");
const quizBox = document.getElementById("quizBox");
const resultBox = document.getElementById("resultBox");
const resultElement = document.getElementById("result");
const restartBtn = document.getElementById("restartBtn");

const quizData = [
  {
    question: "What does HTML primarily do?",
    answers: ["Styles a page", "Structures content", "Stores data", "Runs loops"],
    correct: "Structures content"
  },
  {
    question: "Which keyword is used for a variable that should not be reassigned?",
    answers: ["let", "const", "var", "static"],
    correct: "const"
  },
  {
    question: "Which method selects an element by ID?",
    answers: ["getElementById", "querySelectorAll", "createElement", "appendChild"],
    correct: "getElementById"
  },
  {
    question: "What does addEventListener do?",
    answers: [
      "Deletes HTML",
      "Styles elements",
      "Waits for an event and runs code",
      "Creates arrays"
    ],
    correct: "Waits for an event and runs code"
  }
];





























