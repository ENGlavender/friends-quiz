const questions = [
  {
    question: "What’s Lavender’s favorite color?",
    answers: ["Purple", "Blue", "Pink", "Green"],
    correct: "Purple"
  },
  {
    question: "Which hobby does Lavender love?",
    answers: ["Reading", "Football", "Cooking", "Gaming"],
    correct: "Reading"
  },
  {
    question: "Where did Lavender start learning Turkish?",
    answers: ["At school", "On Duolingo", "With mom", "From TV shows"],
    correct: "From TV shows mom"
  },
  {
    question: "What type of books does Lavender love?",
    answers: ["Mystery", "Romance", "Sad novels", "Science fiction"],
    correct: "Sad novels"
  },
  {
    question: "Which science topic interests Lavender?",
    answers: ["Astronomy", "Biology", "Quantum mechanics", "Chemistry"],
    correct: "Quantum mechanics"
  }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const resultElement = document.getElementById("result");

function showQuestion() {
  // clear old answers
  answersElement.innerHTML = " ";
  
  let q = questions[currentQuestion];
  questionElement.textContent = q.question;
  
  q.answers.forEach(answer => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.classList.add("answer-btn");
    btn.addEventListener("click", () => selectAnswer(answer));
    answersElement.appendChild(btn);
  });
}

function selectAnswer(answer) {
  if (answer === questions[currentQuestion].correct) {
    score++;
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

function showResult() {
  document.getElementById("quiz").style.display = "none";
  resultElement.textContent = `🎉 You scored ${score} out of ${questions.length}!`;
}

showQuestion();
nextBtn.style.display = "none";
