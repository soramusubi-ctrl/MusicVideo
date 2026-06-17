const lyricsInput = document.querySelector("#lyricsInput");
const charCount = document.querySelector("#charCount");
const toast = document.querySelector("#toast");
let selectedStyle = "淡彩シネマ";
let selectedFont = "'Noto Serif JP', serif";
let selectedFontName = "Noto Serif JP";

const sampleLyrics = `透明な朝に　名前を呼んだ
昨日の涙が　光に変わる
遠回りした道も　きっと
ここへ続いていたんだ

雲の向こうへ　手を伸ばして
まだ知らない景色を見に行こう
君となら　どこまでも
この歌を連れてゆける`;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function updateCount() {
  charCount.textContent = `${lyricsInput.value.length} / 500`;
}

function goToStep(step) {
  document.querySelectorAll(".studio-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.dataset.panel === String(step));
  });
  document.querySelectorAll(".progress-step").forEach((button) => {
    button.classList.toggle("active", Number(button.dataset.stepTarget) <= Number(step));
  });
  if (Number(step) === 3) buildResults();
  document.querySelector("#studio").scrollIntoView({ behavior: "smooth", block: "start" });
}

function getSceneLines() {
  const lines = lyricsInput.value.split("\n").map((line) => line.trim()).filter(Boolean);
  const fallback = ["夜の隙間に", "星がこぼれた", "君の声が", "風を連れてくる"];
  return Array.from({ length: 10 }, (_, index) => lines[index % lines.length] || fallback[index % fallback.length]);
}

function buildResults() {
  const resultGrid = document.querySelector("#resultGrid");
  resultGrid.innerHTML = "";
  getSceneLines().forEach((line, index) => {
    const card = document.createElement("article");
    card.className = "result-card";
    card.style.backgroundPosition = `${10 + ((index * 17) % 80)}% center`;
    card.style.animationDelay = `${index * 45}ms`;
    card.style.setProperty("--lyric-font", selectedFont);
    card.innerHTML = `<span>${index + 1}</span><p>${line}</p>`;
    card.title = `${selectedStyle} / ${selectedFontName} / Scene ${index + 1}`;
    resultGrid.append(card);
  });
}

lyricsInput.addEventListener("input", updateCount);
document.querySelector("#sampleButton").addEventListener("click", () => {
  lyricsInput.value = sampleLyrics;
  updateCount();
  showToast("サンプル歌詞を入力しました");
});

document.querySelectorAll("[data-scroll-studio]").forEach((button) => {
  button.addEventListener("click", () => document.querySelector("#studio").scrollIntoView({ behavior: "smooth" }));
});
document.querySelectorAll("[data-next]").forEach((button) => button.addEventListener("click", () => goToStep(button.dataset.next)));
document.querySelectorAll("[data-step-target]").forEach((button) => button.addEventListener("click", () => goToStep(button.dataset.stepTarget)));

document.querySelectorAll(".style-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".style-card").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
    selectedStyle = card.dataset.style;
  });
});

document.querySelectorAll(".font-option").forEach((option) => {
  option.addEventListener("click", () => {
    document.querySelectorAll(".font-option").forEach((item) => item.classList.remove("selected"));
    option.classList.add("selected");
    selectedFont = option.dataset.font;
    selectedFontName = option.dataset.fontName;
    document.querySelector("#selectedFontLabel").textContent = selectedFontName;
  });
});

document.querySelector("#regenerateButton").addEventListener("click", () => {
  buildResults();
  showToast(`${selectedStyle}で再生成しました`);
});
document.querySelector("#downloadButton").addEventListener("click", () => showToast("作品を保存しました"));

updateCount();
