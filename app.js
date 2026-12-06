
const foundations = [
  ["01", "Introduction to Machine Learning", "Understand learning from data, models and predictions."],
  ["02", "Mathematical Foundations", "Explore vectors, matrices, probability, statistics and calculus."],
  ["03", "Data Representation", "Understand features, labels, numerical and categorical data."],
  ["04", "Scikit-learn", "Learn the Python machine learning ecosystem."],
  ["05", "Data Acquisition", "Explore datasets, data collection and web scraping."],
  ["06", "Data Wrangling", "Clean, transform and prepare data for learning."],
  ["07", "Feature Engineering", "Create useful features from raw data."],
  ["08", "Training and Validation", "Understand training, testing and model evaluation."]
];

const algorithms = [
  ["kNN", "K-Nearest Neighbors", "Classifies a new sample using nearby data points."],
  ["NB", "Naive Bayes", "Uses probability and Bayes' theorem for classification."],
  ["LR", "Linear Regression", "Models a relationship between numerical variables."],
  ["LoR", "Logistic Regression", "Estimates probabilities for classification."],
  ["SVM", "Support Vector Machines", "Finds a decision boundary with maximum margin."],
  ["DT", "Decision Trees", "Makes predictions using a sequence of decisions."],
  ["RF", "Random Forests", "Combines multiple decision trees."],
  ["PCA", "Principal Component Analysis", "Reduces dimensionality while preserving variance."],
  ["MDS", "Manifold Learning", "Explores nonlinear low-dimensional data structure."],
  ["KM", "K-Means Clustering", "Groups similar data points into clusters."]
];

function renderCards(items, target) {
  document.getElementById(target).innerHTML = items.map(item => `
    <article class="info-card">
      <span>${item[0]}</span>
      <h3>${item[1]}</h3>
      <p>${item[2]}</p>
    </article>
  `).join("");
}

renderCards(foundations, "foundationCards");
renderCards(algorithms, "algorithmCards");

const noise = document.getElementById("noise");
noise.addEventListener("input", () => {
  document.getElementById("noiseValue").textContent = noise.value;
  drawRegression();
});

const clusters = document.getElementById("clusters");
clusters.addEventListener("input", () => {
  document.getElementById("kValue").textContent = clusters.value;
  drawClusters();
});

const knn = document.getElementById("knn");
knn.addEventListener("input", () => {
  document.getElementById("knnValue").textContent = knn.value;
});

function drawRegression() {
  const canvas = document.getElementById("regressionCanvas");
  const ctx = canvas.getContext("2d");
  const amount = Number(noise.value);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "#d5deeb";
  ctx.beginPath();
  ctx.moveTo(35, 10);
  ctx.lineTo(35, 245);
  ctx.lineTo(485, 245);
  ctx.stroke();

  let points = [];
  for (let i = 0; i < 18; i++) {
    let x = 45 + i * 24;
    let y = 215 - i * 9 + (Math.random() - 0.5) * amount * 1.6;
    points.push({x, y});
    ctx.fillStyle = "#3677dd";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  let meanX = points.reduce((s, p) => s + p.x, 0) / points.length;
  let meanY = points.reduce((s, p) => s + p.y, 0) / points.length;
  let numerator = points.reduce((s, p) => s + (p.x-meanX)*(p.y-meanY), 0);
  let denominator = points.reduce((s, p) => s + (p.x-meanX)**2, 0);
  let slope = numerator / denominator;
  let intercept = meanY - slope * meanX;

  ctx.strokeStyle = "#e46c65";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(40, slope*40 + intercept);
  ctx.lineTo(480, slope*480 + intercept);
  ctx.stroke();

  let ssTot = points.reduce((s,p) => s+(p.y-meanY)**2, 0);
  let ssRes = points.reduce((s,p) => s+(p.y-(slope*p.x+intercept))**2, 0);
  let r2 = 1 - ssRes/ssTot;

  document.getElementById("regressionResult").textContent =
    "Model equation: y = " + slope.toFixed(2) + "x + " +
    intercept.toFixed(2) + " | R² = " + r2.toFixed(3);
}

function drawClusters() {
  const canvas = document.getElementById("clusterCanvas");
  const ctx = canvas.getContext("2d");
  const k = Number(clusters.value);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const centers = [
    [100, 70], [380, 75], [250, 220],
    [110, 220], [390, 210], [250, 80]
  ];
  const colors = ["#3677dd", "#e46c9b", "#1da58d", "#e6a23c", "#8d6cce", "#54a9c4"];

  for (let i = 0; i < 120; i++) {
    const group = Math.floor(Math.random() * k);
    const center = centers[group];
    const x = center[0] + (Math.random() - 0.5) * 95;
    const y = center[1] + (Math.random() - 0.5) * 75;
    ctx.fillStyle = colors[group];
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  document.getElementById("clusterResult").textContent =
    "Illustrative clustering with " + k + " groups. This demo generates sample points; it is not a full K-means optimizer.";
}

function runKNN() {
  const k = Number(knn.value);
  const result = k <= 3 ? "Class A" : "Class B";
  document.getElementById("knnResult").textContent =
    "Illustrative result for K = " + k + ": " + result +
    ". This simplified demo does not calculate distances to a dataset.";
}

const questions = [
  {
    q: "What is the main goal of supervised learning?",
    a: ["Learn from labelled examples", "Find hidden clusters only", "Delete missing data"],
    correct: 0
  },
  {
    q: "Which algorithm is commonly used for clustering?",
    a: ["Linear Regression", "K-Means", "Logistic Regression"],
    correct: 1
  },
  {
    q: "What does PCA mainly help with?",
    a: ["Dimensionality reduction", "Adding labels", "Increasing missing values"],
    correct: 0
  },
  {
    q: "Which quantity is often used to evaluate regression?",
    a: ["Accuracy only", "R-squared", "Number of classes"],
    correct: 1
  },
  {
    q: "What does a Random Forest combine?",
    a: ["Multiple decision trees", "Only one data point", "A single linear equation"],
    correct: 0
  }
];

let currentQuestion = 0;
let answered = false;

function showQuestion() {
  const item = questions[currentQuestion];
  document.getElementById("question").textContent = item.q;
  document.getElementById("quizProgress").textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;
  document.getElementById("quizFeedback").textContent = "";
  answered = false;

  document.getElementById("answers").innerHTML = item.a.map((answer, index) =>
    `<button class="quiz-answer" onclick="checkAnswer(${index})">${answer}</button>`
  ).join("");
}

function checkAnswer(index) {
  if (answered) return;
  answered = true;
  const correct = questions[currentQuestion].correct;
  document.getElementById("quizFeedback").textContent =
    index === correct ? "Correct! Well done." :
    "Not quite. Correct answer: " + questions[currentQuestion].a[correct];
}

function nextQuestion() {
  currentQuestion = (currentQuestion + 1) % questions.length;
  showQuestion();
}

drawRegression();
drawClusters();
showQuestion();
