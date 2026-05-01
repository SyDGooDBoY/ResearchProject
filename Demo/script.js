const rubricWeights = {
  relevance: 0.25,
  coherence: 0.2,
  fluency: 0.2,
  adherence: 0.15,
  creativity: 0.1,
  revisionEffort: 0.1
};

const modelProfiles = [
  {
    name: "GPT-5.5 Pro",
    shortName: "GPT-5.5",
    className: "gpt",
    strengths: ["reasoning", "academic", "analysis", "report", "technical", "structured"],
    scores: { relevance: 9.7, coherence: 9.6, fluency: 9.4, adherence: 9.5, creativity: 8.9, revisionEffort: 9.3 },
    summary: "Highest overall fit for structured, evidence-heavy writing with low revision effort.",
    sample: "Clear thesis, organised evidence, and a practical conclusion."
  },
  {
    name: "Claude Opus 4.7",
    shortName: "Claude",
    className: "claude",
    strengths: ["creative", "story", "tone", "brand", "marketing", "long-form"],
    scores: { relevance: 9.3, coherence: 9.4, fluency: 9.7, adherence: 9.1, creativity: 9.6, revisionEffort: 9.0 },
    summary: "Strongest prose polish, long-form readability, tone control, and creative writing.",
    sample: "Natural pacing, audience-aware phrasing, and strong stylistic control."
  },
  {
    name: "Gemini 3.1 Pro",
    shortName: "Gemini",
    className: "gemini",
    strengths: ["research", "multimodal", "comparison", "planning", "data", "science"],
    scores: { relevance: 9.2, coherence: 8.9, fluency: 8.8, adherence: 8.9, creativity: 8.4, revisionEffort: 8.6 },
    summary: "Good for research-heavy comparison tasks and planning across documents or data.",
    sample: "Separates facts, assumptions, and recommended next steps."
  },
  {
    name: "DeepSeek V4-Pro",
    shortName: "DeepSeek",
    className: "deepseek",
    strengths: ["business", "email", "concise", "budget", "efficient", "workflow"],
    scores: { relevance: 8.9, coherence: 8.6, fluency: 8.4, adherence: 8.8, creativity: 8.0, revisionEffort: 8.8 },
    summary: "Efficient for concise business drafts where direct usability matters most.",
    sample: "Practical wording, direct structure, and quick workplace adaptation."
  },
  {
    name: "Grok 4.1 Thinking",
    shortName: "Grok",
    className: "grok",
    strengths: ["creative", "dialogue", "personality", "social", "humor", "story", "conversation"],
    scores: { relevance: 8.8, coherence: 8.7, fluency: 9.1, adherence: 8.6, creativity: 9.2, revisionEffort: 8.4 },
    summary: "Useful for expressive voice, conversation, and more personality-driven drafts.",
    sample: "Distinctive framing, stronger voice, and less generic variation."
  }
];

const taskBoosts = {
  "Academic Writing": {
    "GPT-5.5 Pro": 0.45,
    "Gemini 3.1 Pro": 0.25,
    "Claude Opus 4.7": 0.15
  },
  "Marketing Content": {
    "Claude Opus 4.7": 0.45,
    "Grok 4.1 Thinking": 0.22,
    "GPT-5.5 Pro": 0.2
  },
  "Business Communication": {
    "DeepSeek V4-Pro": 0.35,
    "GPT-5.5 Pro": 0.3,
    "Gemini 3.1 Pro": 0.12
  },
  "Creative Storytelling": {
    "Claude Opus 4.7": 0.5,
    "Grok 4.1 Thinking": 0.38,
    "GPT-5.5 Pro": 0.18
  }
};

const promptInput = document.querySelector("#prompt");
const taskTypeInput = document.querySelector("#taskType");
const taskNeedInput = document.querySelector("#taskNeed");
const recommendButton = document.querySelector("#recommendButton");
const runSimulationButton = document.querySelector("#runSimulationButton");
const resetSimulationButton = document.querySelector("#resetSimulationButton");
const introScreen = document.querySelector("#introScreen");
const resultSummary = document.querySelector("#resultSummary");
const modelDetail = document.querySelector("#modelDetail");
const rankingTable = document.querySelector("#rankingTable");
const scoreMatrixBody = document.querySelector("#scoreMatrixBody");
const resultsGrid = document.querySelector("#resultsGrid");
const weightedChart = document.querySelector("#weightedChart");
const radarChart = document.querySelector("#radarChart");
const taskChart = document.querySelector("#taskChart");

const samplePromptsByTask = {
  "Academic Writing": "Write a structured academic summary comparing AI writing models for university research.",
  "Marketing Content": "Write persuasive marketing copy for a new AI writing assistant.",
  "Business Communication": "Draft a concise business email for an executive audience.",
  "Creative Storytelling": "Write a creative story opening with a distinctive voice."
};

let currentRankedModels = [];
let selectedModelName = "";

function weightedScore(scores) {
  return Object.entries(rubricWeights).reduce((total, [key, weight]) => total + scores[key] * weight, 0);
}

function keywordBoost(profile, prompt) {
  const normalizedPrompt = prompt.toLowerCase();
  return profile.strengths.reduce((boost, keyword) => {
    return normalizedPrompt.includes(keyword) ? boost + 0.12 : boost;
  }, 0);
}

function rankModels(taskType, prompt) {
  const boosts = taskBoosts[taskType] || {};
  const quality = promptQuality(prompt);
  return modelProfiles
    .map((profile) => {
      const base = weightedScore(profile.scores);
      const total = Math.max(1, Math.min(10, (base + (boosts[profile.name] || 0) + keywordBoost(profile, prompt)) * quality.multiplier - quality.penalty));
      return { ...profile, total, promptWarning: quality.warning };
    })
    .sort((a, b) => b.total - a.total);
}

function promptQuality(prompt) {
  const value = prompt.trim().toLowerCase();
  const words = value.split(/\s+/).filter(Boolean);
  const taskSignals = ["write", "draft", "create", "generate", "summarize", "rewrite", "email", "essay", "report", "story", "copy", "article", "letter", "proposal"];

  if (words.length === 0) {
    return { multiplier: 0.62, penalty: 1.2, warning: "No prompt was provided, so scores are reduced for missing task information." };
  }

  const hasTaskSignal = taskSignals.some((signal) => value.includes(signal));

  if (words.length < 3 || !hasTaskSignal) {
    return { multiplier: 0.68, penalty: 1.0, warning: "The prompt is too short or unclear, so scores are reduced because the model has little writing task context." };
  }

  if (words.length < 10) {
    return { multiplier: 0.86, penalty: 0.25, warning: "The prompt is usable but underspecified, so scores are slightly reduced." };
  }

  return { multiplier: 1, penalty: 0, warning: "" };
}

function renderAll() {
  const taskType = taskTypeInput.value;
  const prompt = [taskNeedInput.value, promptInput.value].join(" ").trim();
  const ranked = rankModels(taskType, prompt);
  currentRankedModels = ranked;
  if (!selectedModelName || !ranked.some((model) => model.name === selectedModelName)) {
    selectedModelName = ranked[0].name;
  }
  renderSummary(ranked, taskType);
  renderRanking(ranked);
  renderModelDetail(ranked);
  renderMatrix(ranked);
  renderCharts(ranked);
  renderPreview(ranked);
  postRenderMotion();
}

function renderSummary(ranked, taskType) {
  const [winner, runnerUp] = ranked;
  const margin = winner.total - runnerUp.total;

  resultSummary.innerHTML = `
    <div class="winner-block">
      <span class="winner-label">Best result for ${taskType}</span>
      <strong class="winner-name">${winner.name}</strong>
      <p>${winner.summary}</p>
      ${winner.promptWarning ? `<p class="warning-text">${winner.promptWarning}</p>` : ""}
      <p>Lead over second place: ${margin.toFixed(1)} points. Strongest dimension: ${bestDimension(winner.scores)}.</p>
    </div>
    <div class="summary-score">
      <span class="score-label">Weighted score</span>
      <strong>${winner.total.toFixed(1)}</strong>
      <span>/ 10</span>
    </div>
  `;
}

function renderRanking(ranked) {
  rankingTable.innerHTML = `
    <div class="ranking-header">
      <span>Rank</span>
      <span>Model</span>
      <span>Score</span>
      <span>Relative strength</span>
    </div>
    ${ranked.map((model, index) => `
      <button class="ranking-row ${model.name === selectedModelName ? "is-selected" : ""}" type="button" data-model="${model.name}">
        <span class="rank-number">#${index + 1}</span>
        <span class="model-name">${model.name} <span class="mobile-score">${model.total.toFixed(1)}</span></span>
        <span class="score-value">${model.total.toFixed(1)}</span>
        <span class="score-bar-wrap" aria-label="${model.name} score ${model.total.toFixed(1)} out of 10">
          <span class="score-bar ${model.className}" style="width: ${model.total * 10}%"></span>
        </span>
      </button>
    `).join("")}
  `;

  rankingTable.querySelectorAll("[data-model]").forEach((row) => {
    row.addEventListener("click", () => selectModel(row.dataset.model));
  });
}

function renderModelDetail(ranked) {
  const model = ranked.find((item) => item.name === selectedModelName) || ranked[0];
  const rank = ranked.findIndex((item) => item.name === model.name) + 1;
  const dimensions = [
    ["Relevance", model.scores.relevance],
    ["Coherence", model.scores.coherence],
    ["Fluency", model.scores.fluency],
    ["Adherence", model.scores.adherence],
    ["Creativity", model.scores.creativity],
    ["Revision", model.scores.revisionEffort]
  ];

  modelDetail.innerHTML = `
    <div class="detail-head">
      <div>
        <span class="detail-kicker">Selected model</span>
        <h2>${model.name}</h2>
      </div>
      <strong>${model.total.toFixed(1)} / 10</strong>
    </div>
    <p>${model.summary}</p>
    <div class="detail-meta">
      <span>Current rank: #${rank}</span>
      <span>Best dimension: ${bestDimension(model.scores)}</span>
    </div>
    <div class="detail-bars">
      ${dimensions.map(([label, value]) => `
        <div class="detail-bar-row">
          <span>${label}</span>
          <div class="detail-bar-track">
            <span class="detail-bar ${model.className}" style="width: ${value * 10}%"></span>
          </div>
          <strong>${value.toFixed(1)}</strong>
        </div>
      `).join("")}
    </div>
  `;
  syncSelectedVisuals();
}

function renderMatrix(ranked) {
  const dimensions = [
    ["Relevance", "relevance"],
    ["Coherence", "coherence"],
    ["Fluency", "fluency"],
    ["Adherence", "adherence"],
    ["Creativity", "creativity"],
    ["Revision", "revisionEffort"]
  ];

  scoreMatrixBody.innerHTML = dimensions.map(([label, key]) => `
    <section class="dimension-row">
      <div class="dimension-title">
        <strong>${label}</strong>
        <span>${dimensionDescription(key)}</span>
      </div>
      <div class="dimension-bars">
        ${ranked.map((model) => `
          <button class="dimension-model" type="button" data-model="${model.name}">
            <span class="dimension-model-name">${model.shortName}</span>
            <span class="dimension-bar-track">
              <span class="dimension-bar ${model.className}" style="width: ${model.scores[key] * 10}%"></span>
            </span>
            <strong>${model.scores[key].toFixed(1)}</strong>
          </button>
        `).join("")}
      </div>
    </section>
  `).join("");

  scoreMatrixBody.querySelectorAll("[data-model]").forEach((row) => {
    row.addEventListener("click", () => selectModel(row.dataset.model));
  });
  syncSelectedVisuals();
}

function dimensionDescription(key) {
  const descriptions = {
    relevance: "Prompt fit and factual reliability",
    coherence: "Structure and logical flow",
    fluency: "Language polish and readability",
    adherence: "Format, tone, and constraint following",
    creativity: "Originality and practical usefulness",
    revisionEffort: "Lower editing workload"
  };
  return descriptions[key];
}

function renderCharts(ranked) {
  renderWeightedChart(ranked);
  renderRadarChart(ranked[0]);
  renderTaskChart();
  syncSelectedVisuals();
}

function renderWeightedChart(ranked) {
  const topScore = ranked[0].total;
  weightedChart.innerHTML = ranked.map((model) => `
    <button class="visual-row" type="button" data-model="${model.name}">
      <div class="visual-row-head">
        <strong>${model.shortName}</strong>
        <span>${model.total.toFixed(1)}</span>
      </div>
      <div class="visual-bar-track">
        <span class="visual-bar ${model.className}" style="width: ${model.total * 10}%"></span>
      </div>
      <small>${(topScore - model.total).toFixed(1)} behind leader</small>
    </button>
  `).join("");

  weightedChart.querySelectorAll("[data-model]").forEach((row) => {
    row.addEventListener("click", () => selectModel(row.dataset.model));
  });
}

function renderRadarChart(model) {
  const dimensions = [
    ["Relevance", model.scores.relevance],
    ["Coherence", model.scores.coherence],
    ["Fluency", model.scores.fluency],
    ["Adherence", model.scores.adherence],
    ["Creativity", model.scores.creativity],
    ["Revision", model.scores.revisionEffort]
  ];
  const center = 120;
  const radius = 78;
  const rings = [0.25, 0.5, 0.75, 1];
  const points = dimensions.map(([, value], index) => radarPoint(index, dimensions.length, center, radius * (value / 10))).join(" ");
  const axes = dimensions.map(([label], index) => {
    const end = radarPoint(index, dimensions.length, center, radius);
    const text = radarPoint(index, dimensions.length, center, radius + 22).split(",");
    return `<line x1="${center}" y1="${center}" x2="${end.split(",")[0]}" y2="${end.split(",")[1]}" />
      <text x="${text[0]}" y="${text[1]}">${label}</text>`;
  }).join("");
  const grid = rings.map((scale) => {
    const ringPoints = dimensions.map(([,], index) => radarPoint(index, dimensions.length, center, radius * scale)).join(" ");
    return `<polygon points="${ringPoints}" class="radar-ring-poly" />`;
  }).join("");

  radarChart.innerHTML = `
    <svg viewBox="0 0 240 240" role="img" aria-label="${model.name} radar chart">
      <g class="radar-grid">${grid}${axes}</g>
      <polygon points="${points}" class="radar-area ${model.className}" />
    </svg>
    <div class="radar-caption">
      <strong>${model.name}</strong>
      <span>${bestDimension(model.scores)}</span>
    </div>
  `;
}

function radarPoint(index, total, center, radius) {
  const angle = -Math.PI / 2 + (Math.PI * 2 * index) / total;
  const x = center + Math.cos(angle) * radius;
  const y = center + Math.sin(angle) * radius;
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}

function renderTaskChart() {
  taskChart.innerHTML = Object.keys(taskBoosts).map((task) => {
    const ranked = rankModels(task, samplePromptsByTask[task]);
    const winner = ranked[0];
    return `
      <div class="task-chart-row">
        <strong>${task}</strong>
        <div>
          <span>${winner.name}</span>
          <small>${winner.total.toFixed(1)} / 10</small>
        </div>
        <div class="visual-bar-track">
          <span class="visual-bar ${winner.className}" style="width: ${winner.total * 10}%"></span>
        </div>
      </div>
    `;
  }).join("");
}

function scoreCell(value) {
  return `<td><span class="dimension-score">${value.toFixed(1)}</span></td>`;
}

function renderPreview(ranked) {
  resultsGrid.innerHTML = ranked.map((model, index) => `
    <article class="preview-card" aria-label="${model.name} scenario preview score">
      <h3>${index + 1}. ${model.shortName}</h3>
      <span class="score-value">${model.total.toFixed(1)} / 10</span>
      <p>${model.sample}</p>
    </article>
  `).join("");
}

function selectModel(modelName) {
  selectedModelName = modelName;
  renderRanking(currentRankedModels);
  renderModelDetail(currentRankedModels);
  renderPreview(currentRankedModels);
  syncSelectedVisuals();
  postRenderMotion();
}

function syncSelectedVisuals() {
  document.querySelectorAll("[data-model]").forEach((element) => {
    element.classList.toggle("is-selected", element.dataset.model === selectedModelName);
  });
}

function inferTaskType(prompt) {
  const value = prompt.toLowerCase();
  if (value.includes("story") || value.includes("creative") || value.includes("fiction")) return "Creative Storytelling";
  if (value.includes("marketing") || value.includes("brand") || value.includes("campaign")) return "Marketing Content";
  if (value.includes("email") || value.includes("business") || value.includes("executive")) return "Business Communication";
  return "Academic Writing";
}

function bestDimension(scores) {
  const labels = {
    relevance: "Relevance and accuracy",
    coherence: "Coherence and structure",
    fluency: "Fluency and style",
    adherence: "Task adherence",
    creativity: "Creativity and usefulness",
    revisionEffort: "Low revision effort"
  };
  const [key, value] = Object.entries(scores).sort((a, b) => b[1] - a[1])[0];
  return `${labels[key]} (${value.toFixed(1)})`;
}

function runPrompt() {
  if (promptInput.value.trim()) {
    taskTypeInput.value = inferTaskType(promptInput.value);
  }
  selectedModelName = "";
  renderAll();
  flashRunButton();
}

function flashRunButton() {
  const originalText = runSimulationButton.textContent;
  runSimulationButton.textContent = "Updated";
  window.setTimeout(() => {
    runSimulationButton.textContent = originalText;
  }, 900);
}

function resetSimulation() {
  taskNeedInput.value = "";
  promptInput.value = "";
  taskTypeInput.value = "Academic Writing";
  renderAll();
}


let revealObserver;

function postRenderMotion() {
  window.requestAnimationFrame(() => {
    animateScoreBars();
    setupRevealMotion();
  });
}

function animateScoreBars() {
  const bars = document.querySelectorAll(".score-bar, .detail-bar, .dimension-bar, .visual-bar");
  bars.forEach((bar, index) => {
    const finalWidth = bar.style.width || "0%";
    bar.style.width = "0%";
    window.setTimeout(() => {
      bar.style.width = finalWidth;
    }, 40 + index * 18);
  });
}

function setupRevealMotion() {
  const revealTargets = document.querySelectorAll(".control-panel, .results-panel, .panel, .chart-card, .dimension-row, .preview-card");

  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
  }

  revealTargets.forEach((target, index) => {
    if (target.dataset.revealRegistered === "true") return;
    target.classList.add("reveal-item");
    target.style.transitionDelay = `${Math.min(index * 35, 220)}ms`;
    target.dataset.revealRegistered = "true";
    revealObserver.observe(target);
  });
}

recommendButton.addEventListener("click", renderAll);
runSimulationButton.addEventListener("click", runPrompt);
resetSimulationButton.addEventListener("click", resetSimulation);
taskTypeInput.addEventListener("change", renderAll);
introScreen.addEventListener("click", () => {
  hideIntro();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === "Escape" || event.key === " ") {
    hideIntro();
  }
});

function hideIntro() {
  if (introScreen.classList.contains("is-hidden")) return;
  introScreen.classList.add("is-hidden");
  document.body.classList.remove("intro-open");
}

document.body.classList.add("intro-open");
renderAll();
