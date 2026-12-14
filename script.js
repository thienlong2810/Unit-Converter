const LB_PER_KG = 2.20462262185;
let exchangeRate = parseFloat(localStorage.getItem("usd_vnd_rate")) || 26050;
let currentLang = localStorage.getItem("app_lang") || "vi";

const uiText = {
  vi: {
    subtitle: "Đổi đơn vị nhanh",
    langBtn: "VN",
    swapBtn: "⇅ Đổi chiều"
  },
  en: {
    subtitle: "Quick Unit Converter",
    langBtn: "EN",
    swapBtn: "⇅ Swap"
  }
};

const categories = {
  temp: {
    btnLabel: { vi: "🌡️ Nhiệt độ", en: "🌡️ Temperature" },
    title: { vi: "Nhiệt độ", en: "Temperature" },
    us: {
      f: {
        label: { vi: "°F (Độ F - Mỹ)", en: "°F (Fahrenheit - US)" },
        toBase: (v) => (v - 32) * (5 / 9),
        fromBase: (v) => (v * 9) / 5 + 32
      }
    },
    vn: {
      c: {
        label: { vi: "°C (Độ C - Việt Nam)", en: "°C (Celsius - VN)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  area: {
    btnLabel: { vi: "🏠 Diện tích", en: "🏠 Area" },
    title: { vi: "Diện tích", en: "Area" },
    us: {
      sqft: {
        label: { vi: "sq ft (Feet vuông - Mỹ)", en: "sq ft (Square Feet - US)" },
        toBase: (v) => v * 0.09290304,
        fromBase: (v) => v / 0.09290304
      }
    },
    vn: {
      sqm: {
        label: { vi: "m² (Mét vuông - VN)", en: "m² (Square Meters - VN)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  weight: {
    btnLabel: { vi: "⚖️ Cân nặng", en: "⚖️ Weight" },
    title: { vi: "Cân nặng", en: "Weight" },
    us: {
      lb: {
        label: { vi: "lb (Pound - Mỹ)", en: "lb (Pound - US)" },
        toBase: (v) => v * 453.59237,
        fromBase: (v) => v / 453.59237
      },
      oz: {
        label: { vi: "oz (Ounce - Mỹ)", en: "oz (Ounce - US)" },
        toBase: (v) => v * 28.349523125,
        fromBase: (v) => v / 28.349523125
      }
    },
    vn: {
      kg: {
        label: { vi: "kg (Kilôgam - VN)", en: "kg (Kilogram - VN)" },
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      lang: {
        label: { vi: "Lạng (100g - VN)", en: "Lạng (100g - VN)" },
        toBase: (v) => v * 100,
        fromBase: (v) => v / 100
      },
      g: {
        label: { vi: "g (Gam - VN)", en: "g (Gram - VN)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  length: {
    btnLabel: { vi: "📏 Độ dài", en: "📏 Length" },
    title: { vi: "Độ dài", en: "Length" },
    us: {
      mi: {
        label: { vi: "miles (Dặm - Mỹ)", en: "miles (US)" },
        toBase: (v) => v * 1609.344,
        fromBase: (v) => v / 1609.344
      },
      yd: {
        label: { vi: "yd (Yard - Mỹ)", en: "yd (Yard - US)" },
        toBase: (v) => v * 0.9144,
        fromBase: (v) => v / 0.9144
      },
      ft: {
        label: { vi: "ft (Feet - Mỹ)", en: "ft (Feet - US)" },
        toBase: (v) => v * 0.3048,
        fromBase: (v) => v / 0.3048
      },
      in: {
        label: { vi: "in (Inch - Mỹ)", en: "in (Inch - US)" },
        toBase: (v) => v * 0.0254,
        fromBase: (v) => v / 0.0254
      }
    },
    vn: {
      km: {
        label: { vi: "km (Kilômét - VN)", en: "km (Kilometer - VN)" },
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      m: {
        label: { vi: "m (Mét - VN)", en: "m (Meter - VN)" },
        toBase: (v) => v,
        fromBase: (v) => v
      },
      cm: {
        label: { vi: "cm (Centimét - VN)", en: "cm (Centimeter - VN)" },
        toBase: (v) => v * 0.01,
        fromBase: (v) => v / 0.01
      }
    }
  },

  volume: {
    btnLabel: { vi: "🥤 Thể tích", en: "🥤 Volume" },
    title: { vi: "Thể tích", en: "Volume" },
    us: {
      gal: {
        label: { vi: "gallon (Gallon Mỹ)", en: "gallon (US Gallon)" },
        toBase: (v) => v * 3785.411784,
        fromBase: (v) => v / 3785.411784
      },
      qt: {
        label: { vi: "quart (Quart Mỹ)", en: "quart (US Quart)" },
        toBase: (v) => v * 946.352946,
        fromBase: (v) => v / 946.352946
      },
      cup: {
        label: { vi: "cup (Cốc đo Mỹ)", en: "cup (US Cup)" },
        toBase: (v) => v * 236.5882365,
        fromBase: (v) => v / 236.5882365
      },
      floz: {
        label: { vi: "fl oz (Ounce lỏng - Mỹ)", en: "fl oz (Fluid Ounce - US)" },
        toBase: (v) => v * 29.5735295625,
        fromBase: (v) => v / 29.5735295625
      },
      tbsp: {
        label: { vi: "tbsp (Muỗng canh - Mỹ)", en: "tbsp (Tablespoon - US)" },
        toBase: (v) => v * 14.78676478125,
        fromBase: (v) => v / 14.78676478125
      },
      tsp: {
        label: { vi: "tsp (Muỗng cà phê - Mỹ)", en: "tsp (Teaspoon - US)" },
        toBase: (v) => v * 4.92892159375,
        fromBase: (v) => v / 4.92892159375
      }
    },
    vn: {
      l: {
        label: { vi: "L (Lít - VN)", en: "L (Liter - VN)" },
        toBase: (v) => v * 1000,
        fromBase: (v) => v / 1000
      },
      ml: {
        label: { vi: "ml (Mililít - VN)", en: "ml (Milliliter - VN)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    }
  },

  height: {
    btnLabel: { vi: "🧍 Chiều cao", en: "🧍 Height" },
    title: { vi: "Chiều cao", en: "Height" },
    usLabel: { vi: "ft + in (Feet & Inch - Mỹ)", en: "ft + in (Feet & Inches - US)" },
    vnLabel: { vi: "cm (Centimét - VN)", en: "cm (Centimeters - VN)" }
  },

  currency: {
    btnLabel: { vi: "💵 Tiền tệ", en: "💵 Currency" },
    title: { vi: "Tiền tệ", en: "Currency" },
    us: {
      usd: {
        label: { vi: "USD (Đô la Mỹ)", en: "USD ($ - US)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    },
    vn: {
      vnd: {
        label: { vi: "VND (Đồng Việt Nam)", en: "VND (₫ - VN)" },
        toBase: (v) => v / exchangeRate,
        fromBase: (v) => v * exchangeRate
      }
    }
  },

  price: {
    btnLabel: { vi: "🛒 Giá chợ", en: "🛒 Grocery Price" },
    title: { vi: "Giá chợ", en: "Grocery Price" },
    us: {
      usdlb: {
        label: { vi: "USD / lb (Đô / pound - Mỹ)", en: "USD / lb ($ per pound - US)" },
        toBase: (v) => v,
        fromBase: (v) => v
      }
    },
    vn: {
      vndkg: {
        label: { vi: "VND / kg (Đồng / kg - VN)", en: "VND / kg (₫ per kg - VN)" },
        toBase: (v) => v / (LB_PER_KG * exchangeRate),
        fromBase: (v) => v * LB_PER_KG * exchangeRate
      }
    }
  }
};

let currentCat = "temp";
let isSwapped = false;
let selectedUsUnit = "f";
let selectedVnUnit = "c";

const langBtn = document.getElementById("lang-btn");
const subtitle = document.getElementById("subtitle");
const catButtons = document.querySelectorAll(".cat-btn");
const catTitle = document.getElementById("cat-title");
const rateBar = document.getElementById("rate-bar");
const rateInput = document.getElementById("rate-input");
const refreshRateBtn = document.getElementById("refresh-rate-btn");

const labelTop = document.getElementById("label-top");
const labelBottom = document.getElementById("label-bottom");
const selectTop = document.getElementById("select-top");
const selectBottom = document.getElementById("select-bottom");
const inputTop = document.getElementById("input-top");
const inputBottom = document.getElementById("input-bottom");

const heightTop = document.getElementById("height-top");
const heightBottom = document.getElementById("height-bottom");
const ftTop = document.getElementById("ft-top");
const inTop = document.getElementById("in-top");
const ftBottom = document.getElementById("ft-bottom");
const inBottom = document.getElementById("in-bottom");

const swapBtn = document.getElementById("swap-btn");

rateInput.value = exchangeRate;

function formatNum(num, unitKey) {
  if (unitKey === "vnd" || unitKey === "vndkg") {
    return Math.round(num);
  }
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
    labelEl.textContent = sideObj[keys[0]].label[currentLang];
  } else {
    labelEl.style.display = "none";
    selectEl.style.display = "block";
    selectEl.innerHTML = "";
    for (const key of keys) {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = sideObj[key].label[currentLang];
      selectEl.appendChild(opt);
    }
    selectEl.value = selectedKey;
  }
}

function updateUI() {
  const cat = categories[currentCat];
  catTitle.textContent = cat.title[currentLang];

  rateBar.style.display =
    currentCat === "currency" || currentCat === "price" ? "flex" : "none";

  if (currentCat === "height") {
    selectTop.style.display = "none";
    selectBottom.style.display = "none";
    labelTop.style.display = "block";
    labelBottom.style.display = "block";

    if (!isSwapped) {
      labelTop.textContent = cat.usLabel[currentLang];
      labelBottom.textContent = cat.vnLabel[currentLang];
      inputTop.style.display = "none";
      heightTop.style.display = "flex";
      inputBottom.style.display = "block";
      heightBottom.style.display = "none";
    } else {
      labelTop.textContent = cat.vnLabel[currentLang];
      labelBottom.textContent = cat.usLabel[currentLang];
      inputTop.style.display = "block";
      heightTop.style.display = "none";
      inputBottom.style.display = "none";
      heightBottom.style.display = "flex";
    }
    return;
  }

  heightTop.style.display = "none";
  heightBottom.style.display = "none";
  inputTop.style.display = "block";
  inputBottom.style.display = "block";

  if (!isSwapped) {
    renderSide(cat.us, selectedUsUnit, labelTop, selectTop);
    renderSide(cat.vn, selectedVnUnit, labelBottom, selectBottom);
  } else {
    renderSide(cat.vn, selectedVnUnit, labelTop, selectTop);
    renderSide(cat.us, selectedUsUnit, labelBottom, selectBottom);
  }
}

function applyLanguage() {
  document.documentElement.lang = currentLang;
  subtitle.textContent = uiText[currentLang].subtitle;
  langBtn.textContent = uiText[currentLang].langBtn;
  swapBtn.textContent = uiText[currentLang].swapBtn;

  catButtons.forEach((btn) => {
    const key = btn.dataset.cat;
    btn.textContent = categories[key].btnLabel[currentLang];
  });

  updateUI();
}

function clearAllInputs() {
  inputTop.value = "";
  inputBottom.value = "";
  ftTop.value = "";
  inTop.value = "";
  ftBottom.value = "";
  inBottom.value = "";
}

function loadCategory() {
  const cat = categories[currentCat];
  isSwapped = false;
  if (currentCat !== "height") {
    selectedUsUnit = Object.keys(cat.us)[0];
    selectedVnUnit = Object.keys(cat.vn)[0];
  }
  clearAllInputs();
  updateUI();
}

function getActiveUnits() {
  const cat = categories[currentCat];
  const usUnit = cat.us[selectedUsUnit];
  const vnUnit = cat.vn[selectedVnUnit];
  return isSwapped
    ? { topUnit: vnUnit, bottomUnit: usUnit, topKey: selectedVnUnit, bottomKey: selectedUsUnit }
    : { topUnit: usUnit, bottomUnit: vnUnit, topKey: selectedUsUnit, bottomKey: selectedVnUnit };
}

function convertHeight(sourceSide) {
  const usFt = !isSwapped ? ftTop : ftBottom;
  const usIn = !isSwapped ? inTop : inBottom;
  const vnCm = !isSwapped ? inputBottom : inputTop;

  if (sourceSide === "us") {
    if (usFt.value === "" && usIn.value === "") {
      vnCm.value = "";
      return;
    }
    const ft = parseFloat(usFt.value) || 0;
    const inch = parseFloat(usIn.value) || 0;
    const cm = (ft * 12 + inch) * 2.54;
    vnCm.value = Number(cm.toFixed(1));
  } else {
    const cm = parseFloat(vnCm.value);
    if (isNaN(cm)) {
      usFt.value = "";
      usIn.value = "";
      return;
    }
    const totalInches = cm / 2.54;
    let feet = Math.floor(totalInches / 12);
    let inches = Number((totalInches % 12).toFixed(1));
    if (inches >= 12) {
      feet += 1;
      inches = 0;
    }
    usFt.value = feet;
    usIn.value = inches;
  }
}

function convert(source) {
  if (currentCat === "height") {
    if (source === "top") {
      convertHeight(!isSwapped ? "us" : "vn");
    } else {
      convertHeight(!isSwapped ? "vn" : "us");
    }
    return;
  }

  const { topUnit, bottomUnit, topKey, bottomKey } = getActiveUnits();

  if (source === "top") {
    const val = parseFloat(inputTop.value);
    if (isNaN(val)) {
      inputBottom.value = "";
      return;
    }
    const baseVal = topUnit.toBase(val);
    inputBottom.value = formatNum(bottomUnit.fromBase(baseVal), bottomKey);
  } else {
    const val = parseFloat(inputBottom.value);
    if (isNaN(val)) {
      inputTop.value = "";
      return;
    }
    const baseVal = bottomUnit.toBase(val);
    inputTop.value = formatNum(topUnit.fromBase(baseVal), topKey);
  }
}

async function fetchLiveRate() {
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();
    if (data && data.rates && data.rates.VND) {
      exchangeRate = Math.round(data.rates.VND);
      rateInput.value = exchangeRate;
      localStorage.setItem("usd_vnd_rate", exchangeRate);
      if (currentCat === "currency" || currentCat === "price") {
        if (inputTop.value !== "") {
          convert("top");
        } else if (inputBottom.value !== "") {
          convert("bottom");
        }
      }
    }
  } catch (e) {}
}

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "vi" ? "en" : "vi";
  localStorage.setItem("app_lang", currentLang);
  applyLanguage();
});

rateInput.addEventListener("input", () => {
  const val = parseFloat(rateInput.value);
  if (!isNaN(val) && val > 0) {
    exchangeRate = val;
    localStorage.setItem("usd_vnd_rate", exchangeRate);
    if (inputTop.value !== "") {
      convert("top");
    } else if (inputBottom.value !== "") {
      convert("bottom");
    }
  }
});

refreshRateBtn.addEventListener("click", fetchLiveRate);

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

ftTop.addEventListener("input", () => convertHeight("us"));
inTop.addEventListener("input", () => convertHeight("us"));
ftBottom.addEventListener("input", () => convertHeight("us"));
inBottom.addEventListener("input", () => convertHeight("us"));

swapBtn.addEventListener("click", () => {
  if (currentCat === "height") {
    if (!isSwapped) {
      const ft = ftTop.value;
      const inch = inTop.value;
      const cm = inputBottom.value;
      isSwapped = true;
      updateUI();
      inputTop.value = cm;
      ftBottom.value = ft;
      inBottom.value = inch;
    } else {
      const cm = inputTop.value;
      const ft = ftBottom.value;
      const inch = inBottom.value;
      isSwapped = false;
      updateUI();
      ftTop.value = ft;
      inTop.value = inch;
      inputBottom.value = cm;
    }
    return;
  }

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

applyLanguage();
loadCategory();
fetchLiveRate();