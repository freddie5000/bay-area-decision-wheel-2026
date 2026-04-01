const TRIP_DATA = {
  ideas: [
    { title: "SF - Nintendo Store", type: "shop" },
    { title: "Blake Gardens", type: "walk/hike" },
    { title: "Short hillside hike", type: "walk/hike" },
    { title: "Project Hail Mary", type: "movie" },
    { title: "The Super Mario Galaxy Movie", type: "movie" },
    { title: "Ferry to SF", type: "activity" },
    { title: "SF - Mount Tam", type: "walk/hike" },
    { title: "SF - Aer Store", type: "shop" },
    { title: "Fiskue", type: "eat" },
    { title: "Senior Sisig", type: "eat" },
    { title: "SF - La Taqueria", type: "eat" },
    { title: "SF - Fish", type: "eat" },
    { title: "SF - Heath Ceramics - Sausalito", type: "shop" },
    { title: "SF - Heath Manufactory - Mission", type: "shop" },
    { title: "SF - Golden Gate Park", type: "walk/hike" },
    { title: "SF - Japanese Tea Garden", type: "walk/hike" },
    { title: "SF - de Young free day", type: "museum" },
    { title: "SF - Exploratorium", type: "museum" },
    { title: "SF - Academy of Science", type: "museum" },
    { title: "SF - Drive across Golden Gate Bridge", type: "activity" },
  ],
};

const SEGMENT_COLORS = ["#c75b39", "#2f6c6b", "#d68a3c", "#7c8c45", "#9d4f74", "#405f88", "#b65d2f", "#557a70"];

const state = {
  selectedType: "eat",
  options: [],
  wheelRotation: 0,
  isSpinning: false,
};

const typeSelectEl = document.getElementById("typeSelect");
const wheelEl = document.getElementById("wheel");
const wheelCenterButtonEl = document.getElementById("wheelCenterButton");
const winnerTextEl = document.getElementById("winnerText");

boot();

function boot() {
  typeSelectEl.addEventListener("change", () => {
    state.selectedType = typeSelectEl.value;
    buildWheel();
  });

  wheelCenterButtonEl.addEventListener("click", spinWheel);
  buildWheel();
}

function buildWheel() {
  state.options = TRIP_DATA.ideas.filter((idea) => idea.type === state.selectedType);

  if (!state.options.length) {
    wheelEl.style.background = "#ddd";
    wheelEl.innerHTML = "<div class='wheel-empty'>No picks</div>";
    winnerTextEl.textContent = `No ${state.selectedType} ideas yet.`;
    return;
  }

  const segments = state.options.length;
  const angle = 360 / segments;
  const gradientParts = state.options.map((_, index) => {
    const start = index * angle;
    const end = start + angle;
    return `${SEGMENT_COLORS[index % SEGMENT_COLORS.length]} ${start}deg ${end}deg`;
  });

  wheelEl.style.background = `conic-gradient(${gradientParts.join(", ")})`;
  wheelEl.innerHTML = state.options
    .map((item, index) => {
      const rotate = index * angle + angle / 2;
      return `<div class="wheel-label" style="transform: translate(-50%, -50%) rotate(${rotate}deg) translateY(-8.4rem);">${escapeHtml(
        shorten(item.title, 20),
      )}</div>`;
    })
    .join("");

  winnerTextEl.textContent = `Spin for a ${state.selectedType} pick.`;
}

function spinWheel() {
  if (state.isSpinning || !state.options.length) return;

  state.isSpinning = true;
  wheelCenterButtonEl.disabled = true;

  const winnerIndex = Math.floor(Math.random() * state.options.length);
  const sliceAngle = 360 / state.options.length;
  const centerOfSlice = winnerIndex * sliceAngle + sliceAngle / 2;
  const spins = 5 + Math.floor(Math.random() * 3);
  const finalRotation = state.wheelRotation + spins * 360 + (360 - centerOfSlice);

  state.wheelRotation = finalRotation;
  wheelEl.style.transform = `rotate(${finalRotation}deg)`;

  window.setTimeout(() => {
    state.isSpinning = false;
    wheelCenterButtonEl.disabled = false;
    winnerTextEl.textContent = state.options[winnerIndex].title;
  }, 4200);
}

function shorten(value, maxLength) {
  return value.length <= maxLength ? value : `${value.slice(0, maxLength - 1)}…`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
