const categories = {
  temp: {
    title: "Nhiệt độ / Temperature",
    unitA: {
      label: "°F (Fahrenheit - US)",
      toBase: (val) => (val - 32) * (5 / 9),
      fromBase: (val) => (val * 9) / 5 + 32
    },
    unitB: {
      label: "°C (Celsius - VN)",
      toBase: (val) => val,
      fromBase: (val) => val
    }
  },

  area: {
    title: "Diện tích / Area",
    unitA: {
      label: "sq ft (Square Feet - US)",
      toBase: (val) => val * 0.092903,
      fromBase: (val) => val / 0.092903
    },
    unitB: {
      label: "m² (Mét vuông - VN)",
      toBase: (val) => val,
      fromBase: (val) => val
    }
  }
};

let currentCat = "temp";
let isSwapped = false;

const catButtons = document.querySelectorAll(".cat-btn");
const catTitle = document.getElementById("cat-title");
const labelTop = document.getElementById("label-top");
const labelBottom = document.getElementById("label-bottom");
const inputTop = document.getElementById("input-top");
const inputBottom = document.getElementById("input-bottom");
const swapBtn = document.getElementById("swap-btn");

function formatNum(num) {
  return Number(num.toFixed(2));
}

function updateUI() {
  const cat = categories[currentCat];
  catTitle.textContent = cat.title;

  const topUnit = isSwapped ? cat.unitB : cat.unitA;
  const bottomUnit = isSwapped ? cat.unitA : cat.unitB;

  labelTop.textContent = topUnit.label;
  labelBottom.textContent = bottomUnit.label;
}

function convert(source) {
  const cat = categories[currentCat];
  const topUnit = isSwapped ? cat.unitB : cat.unitA;
  const bottomUnit = isSwapped ? cat.unitA : cat.unitB;

  if (source === "top") {
    const val = parseFloat(inputTop.value);
    if (isNaN(val)) {
      inputBottom.value = "";
      return;
    }
    const baseVal = topUnit.toBase(val);
    inputBottom.value = formatNum(bottomUnit.fromBase(baseVal));
  } else {
    const val = parseFloat(inputBottom.value);
    if (isNaN(val)) {
      inputTop.value = "";
      return;
    }
    const baseVal = bottomUnit.toBase(val);
    inputTop.value = formatNum(topUnit.fromBase(baseVal));
  }
}

inputTop.addEventListener("input", () => convert("top"));
inputBottom.addEventListener("input", () => convert("bottom"));

swapBtn.addEventListener("click", () => {
  isSwapped = !isSwapped;
  const tempVal = inputTop.value;
  inputTop.value = inputBottom.value;
  inputBottom.value = tempVal;
  updateUI();
});

catButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    catButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    currentCat = btn.dataset.cat;
    isSwapped = false;
    inputTop.value = "";
    inputBottom.value = "";
    updateUI();
  });
});

updateUI();