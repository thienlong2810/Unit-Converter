const categories = {
  temp: {
    title: "Nhiệt độ / Temperature",
    us: {
      f: {
        label: "°F (Fahrenheit - US)",
        toBase: (v) => (v - 32) * (5 / 9),
        fromBase: (v) => (v * 9) / 5 + 32
      }
    },
    vn: {
      c: {
        label: "°C (Celsius - VN)",
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  area: {
    title: "Diện tích / Area",
    us: {
      sqft: {
        label: "sq ft (Square Feet - US)",
        toBase: (v) => v * 0.09290304,
        fromBase: (v) => v / 0.09290304
      }
    },
    vn: {
      sqm: {
        label: "m² (Mét vuông - VN)",
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  weight: {
    title: "Cân nặng / Weight",
    us: {
      lb: {
        label: "lb (Pound - US)",
        toBase: (v) => v * 453.59237,
        fromBase: (v) => v / 453.59237
      },
      oz: {
        label: "oz (Ounce - US)",
        toBase: (v) => v * 28.349523125,
        fromBase: (v) => v / 28.349523125
      }
    },
    vn: {
      kg: {
        label: "kg (Kilogram - VN)",
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      lang: {
        label: "Lạng (100g - VN)",
        toBase: (v) => v * 100,
        fromBase: (v) => v / 100
      },
      g: {
        label: "g (Gram - VN)",
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  length: {
    title: "Độ dài / Length",
    us: {
      mi: {
        label: "miles (Dặm - US)",
        toBase: (v) => v * 1609.344,
        fromBase: (v) => v / 1609.344
      },
      yd: {
        label: "yd (Yard - US)",
        toBase: (v) => v * 0.9144,
        fromBase: (v) => v / 0.9144
      },
      ft: {
        label: "ft (Feet - US)",
        toBase: (v) => v * 0.3048,
        fromBase: (v) => v / 0.3048
      },
      in: {
        label: "in (Inch - US)",
        toBase: (v) => v * 0.0254,
        fromBase: (v) => v / 0.0254
      }
    },
    vn: {
      km: {
        label: "km (Kilômét - VN)",
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      m: {
        label: "m (Mét - VN)",
        toBase: (v) => v,
        fromBase: (v) => v
      },
      cm: {
        label: "cm (Centimét - VN)",
        toBase: (v) => v * 0.01,
        fromBase: (v) => v / 0.01
      }
    }
  },

  volume: {
    title: "Thể tích / Volume",
    us: {
      gal: {
        label: "gallon (US Gallon)",
        toBase: (v) => v * 3785.411784,
        fromBase: (v) => v / 3785.411784
      },
      qt: {
        label: "quart (US Quart)",
        toBase: (v) => v * 946.352946,
        fromBase: (v) => v / 946.352946
      },
      cup: {
        label: "cup (US Cup)",
        toBase: (v) => v * 236.5882365,
        fromBase: (v) => v / 236.5882365
      },
      floz: {
        label: "fl oz (Fluid Ounce - US)",
        toBase: (v) => v * 29.5735295625,
        fromBase: (v) => v / 29.5735295625
      },
      tbsp: {
        label: "tbsp (Muỗng canh - US)",
        toBase: (v) => v * 14.78676478125,
        fromBase: (v) => v / 14.78676478125
      },
      tsp: {
        label: "tsp (Muỗng cà phê - US)",
        toBase: (v) => v * 4.92892159375,
        fromBase: (v) => v / 4.92892159375
      }
    },
    vn: {
      l: {
        label: "L (Lít - VN)",
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      ml: {
        label: "ml (Mililít - VN)",
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  }
};

let currentCat = "temp";
let isSwapped = false;
let selectedUsUnit = "f";
let selectedVnUnit = "c";

const catButtons = document.querySelectorAll(".cat-btn");
const catTitle = document.getElementById("cat-title");
const labelTop = document.getElementById("label-top");
const labelBottom = document.getElementById("label-bottom");
const selectTop = document.getElementById("select-top");
const selectBottom = document.getElementById("select-bottom");
const inputTop = document.getElementById("input-top");
const inputBottom = document.getElementById("input-bottom");
const swapBtn = document.getElementById("swap-btn");

function formatNum(num) {
  if (Math.abs(num) > 0 && Math.abs(num) < 1) {
    return Number(num.toFixed(4));
  }
  return Number(num.toFixed(2));
}

function renderSide(sideObj, selectedKey, labelEl, selectEl) {
  const keys = Object.keys(sideObj);
  if (keys.length === 1) {
    labelEl.style.display = "block";
    selectEl.style.display = "none";
    labelEl.textContent = sideObj[keys[0]].label;
  } else {
    labelEl.style.display = "none";
    selectEl.style.display = "block";
    selectEl.innerHTML = "";
    for (const key of keys) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = sideObj[key].label;
      selectEl.appendChild(opt);
    }
    selectEl.value = selectedKey;
  }
}

function updateUI() {
  const cat = categories[currentCat];
  catTitle.textContent = cat.title;

  if (!isSwapped) {
    renderSide(cat.us, selectedUsUnit, labelTop, selectTop);
    renderSide(cat.vn, selectedVnUnit, labelBottom, selectBottom);
  } else {
    renderSide(cat.vn, selectedVnUnit, labelTop, selectTop);
    renderSide(cat.us, selectedUsUnit, labelBottom, selectBottom);
  }
}

function loadCategory() {
  const cat = categories[currentCat];
  isSwapped = false;
  selectedUsUnit = Object.keys(cat.us)[0];
  selectedVnUnit = Object.keys(cat.vn)[0];
  inputTop.value = "";
  inputBottom.value = "";
  updateUI();
}

function getActiveUnits() {
  const cat = categories[currentCat];
  const usUnit = cat.us[selectedUsUnit];
  const vnUnit = cat.vn[selectedVnUnit];
  return isSwapped
    ? { topUnit: vnUnit, bottomUnit: usUnit }
    : { topUnit: usUnit, bottomUnit: vnUnit };
}

function convert(source) {
  const { topUnit, bottomUnit } = getActiveUnits();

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

selectTop.addEventListener("change", () => {
  if (!isSwapped) {
    selectedUsUnit = selectTop.value;
  } else {
    selectedVnUnit = selectTop.value;
  }
  if (inputTop.value !== "") {
    convert("top");
  } else if (inputBottom.value !== "") {
    convert("bottom");
  }
});

selectBottom.addEventListener("change", () => {
  if (!isSwapped) {
    selectedVnUnit = selectBottom.value;
  } else {
    selectedUsUnit = selectBottom.value;
  }
  if (inputTop.value !== "") {
    convert("top");
  } else if (inputBottom.value !== "") {
    convert("bottom");
  }
});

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
    loadCategory();
  });
});

loadCategory();