const state = {
  currentQuestions: [],
  currentIndex: 0,
  score: 0,
  results: [],
  currentScenario: null
};

const screens = {
  home: document.getElementById("home-screen"),
  category: document.getElementById("category-screen"),
  quiz: document.getElementById("quiz-screen"),
  result: document.getElementById("result-screen"),
  final: document.getElementById("final-screen")
};

const elements = {
  progressSummary: document.getElementById("progress-summary"),
  questionCounter: document.getElementById("question-counter"),
  questionCategory: document.getElementById("question-category"),
  scenarioTitle: document.getElementById("scenario-title"),
  scenarioText: document.getElementById("scenario-text"),
  resultTitle: document.getElementById("result-title"),
  resultCorrectAnswer: document.getElementById("result-correct-answer"),
  resultExplanation: document.getElementById("result-explanation"),
  riskList: document.getElementById("risk-list"),
  principleText: document.getElementById("principle-text"),
  learnMoreText: document.getElementById("learn-more-text"),
  finalScore: document.getElementById("final-score"),
  finalVerdict: document.getElementById("final-verdict"),
  takeawayList: document.getElementById("takeaway-list")
};

function showScreen(screenName) {
  Object.values(screens).forEach(screen => screen.classList.remove("active"));
  screens[screenName].classList.add("active");
}

function resetRound(questions) {
  state.currentQuestions = questions;
  state.currentIndex = 0;
  state.score = 0;
  state.results = [];
  state.currentScenario = null;
}

function renderQuestion() {
  const scenario = state.currentQuestions[state.currentIndex];
  state.currentScenario = scenario;

  elements.questionCounter.textContent = `Question ${state.currentIndex + 1} of ${state.currentQuestions.length}`;
  elements.questionCategory.textContent = Utils.categoryLabel(scenario.category);
  elements.scenarioTitle.textContent = scenario.title;
  elements.scenarioText.textContent = scenario.text;

  showScreen("quiz");
}

function renderResult(selectedAnswer) {
  const scenario = state.currentScenario;
  const correct = selectedAnswer === scenario.answers.correct;

  if (correct) {
    state.score += 1;
  }

  state.results.push({
    category: scenario.category,
    correct
  });

  elements.resultTitle.textContent = correct ? "Correct" : "Not quite";
  elements.resultCorrectAnswer.textContent = `Best answer: ${formatAnswerLabel(scenario.answers.correct)}`;
  elements.resultExplanation.textContent = scenario.answers.explanation;
  elements.principleText.textContent = scenario.answers.principle;
  elements.learnMoreText.textContent = scenario.answers.learnMore;

  elements.riskList.innerHTML = "";
  scenario.answers.risks.forEach(risk => {
    const li = document.createElement("li");
    li.textContent = risk;
    elements.riskList.appendChild(li);
  });

  showScreen("result");
}

function renderFinal() {
  const total = state.currentQuestions.length;
  elements.finalScore.textContent = `You scored ${state.score} out of ${total}.`;
  elements.finalVerdict.textContent = Utils.verdictLabel(state.score, total);

  const takeaways = buildTakeaways();
  elements.takeawayList.innerHTML = "";
  takeaways.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    elements.takeawayList.appendChild(li);
  });

  StorageAPI.updateAfterRound({
    totalQuestions: total,
    score: state.score,
    results: state.results
  }).then(loadProgressSummary);

  showScreen("final");
}

function buildTakeaways() {
  const missedCategories = {};
  state.results.forEach((item, index) => {
    if (!item.correct) {
      missedCategories[item.category] = (missedCategories[item.category] || 0) + 1;
    }
  });

  const sortedMisses = Object.entries(missedCategories).sort((a, b) => b[1] - a[1]);
  const takeaways = [
    "Ask whether the feature expands attack surface before approving release.",
    "High-risk access paths should have stronger security than normal user flows.",
    "If a control is delayed, define real compensating mitigations before shipping."
  ];

  if (sortedMisses.length > 0) {
    takeaways[0] = `Review ${Utils.categoryLabel(sortedMisses[0][0])} scenarios again for stronger judgment.`;
  }

  return takeaways;
}

function formatAnswerLabel(answer) {
  const labels = {
    ship: "Ship",
    mitigate: "Ship with mitigations",
    do_not_ship: "Do not ship"
  };
  return labels[answer] || answer;
}

async function loadProgressSummary() {
  const stats = await StorageAPI.getStats();
  const accuracy = stats.questionsAnswered === 0
    ? 0
    : Math.round((stats.correctAnswers / stats.questionsAnswered) * 100);

  elements.progressSummary.innerHTML = `
    <div>Rounds played: ${stats.roundsPlayed}</div>
    <div>Questions answered: ${stats.questionsAnswered}</div>
    <div>Accuracy: ${accuracy}%</div>
  `;
}

document.getElementById("quick-round-btn").addEventListener("click", () => {
  resetRound(QuizEngine.createQuickRound());
  renderQuestion();
});

document.getElementById("practice-btn").addEventListener("click", () => {
  showScreen("category");
});

document.getElementById("back-home-btn").addEventListener("click", () => {
  showScreen("home");
});

document.querySelectorAll(".category-btn").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.category;
    resetRound(QuizEngine.createCategoryRound(category));
    renderQuestion();
  });
});

document.querySelectorAll(".answer-btn").forEach(button => {
  button.addEventListener("click", () => {
    renderResult(button.dataset.answer);
  });
});

document.getElementById("next-btn").addEventListener("click", () => {
  state.currentIndex += 1;

  if (state.currentIndex >= state.currentQuestions.length) {
    renderFinal();
  } else {
    renderQuestion();
  }
});

document.getElementById("play-again-btn").addEventListener("click", () => {
  resetRound(QuizEngine.createQuickRound());
  renderQuestion();
});

document.getElementById("home-btn").addEventListener("click", () => {
  showScreen("home");
});

loadProgressSummary();