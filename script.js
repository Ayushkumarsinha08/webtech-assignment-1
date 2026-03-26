let currentQuestion = 0;
let score = 0;
let selectedOption = null;

// Shuffle questions (randomization)
questions.sort(() => Math.random() - 0.5);

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const feedbackEl = document.getElementById("feedback");
const progressEl = document.getElementById("progress");
const scoreEl = document.getElementById("score");

function loadQuestion() {
  const q = questions[currentQuestion];

  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  feedbackEl.classList.remove("show");

  progressEl.textContent = `Question ${currentQuestion + 1}/${questions.length}`;

  q.options.forEach(option => {
    const div = document.createElement("div");
    div.textContent = option;
    div.classList.add("option");

    div.addEventListener("click", () => {
      document.querySelectorAll(".option").forEach(o => o.classList.remove("selected"));
      div.classList.add("selected");
      selectedOption = option;
    });

    optionsEl.appendChild(div);
  });
}

document.getElementById("submit").addEventListener("click", () => {
  if (!selectedOption) {
    alert("Select an option!");
    return;
  }

  const correct = questions[currentQuestion].answer;

  if (selectedOption === correct) {
    score++;
    feedbackEl.textContent = "✅ Correct!";
  } else {
    feedbackEl.textContent = `❌ Wrong! Correct: ${correct}`;
  }

  feedbackEl.classList.add("show");

  setTimeout(() => {
    currentQuestion++;
    selectedOption = null;

    if (currentQuestion < questions.length) {
      loadQuestion();
    } else {
      showScore();
    }
  }, 1000);
});

function showScore() {
  document.querySelector(".quiz-container").innerHTML = `
    <h2>Your Score: ${score}/${questions.length}</h2>
    <button onclick="location.reload()">Retry</button>
  `;
}

// Initial load
loadQuestion();