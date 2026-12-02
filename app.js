const UNITS = ["NmL/min", "Nm³/h", "kmol/h", "MMSCFD"];
const R = 8.314462618; // Pa m3/(mol K)
const FT3_PER_M3 = 35.3146667;

const $ = (id) => document.getElementById(id);
const valueEl = $("value");
const unitEl = $("fromUnit");
const tempEl = $("temperature");
const pressureEl = $("pressure");
const resultsEl = $("results");
const molarVolumeEl = $("molarVolume");
const errorEl = $("error");

function molarVolume(tempC, pressureKPaAbs) {
  return R * (tempC + 273.15) / (pressureKPaAbs * 1000) * 1000;
}

function toKmolPerHour(value, unit, vm) {
  if (unit === "NmL/min") return value * 60 / (1e6 * vm);
  if (unit === "Nm³/h") return value / vm;
  if (unit === "kmol/h") return value;
  if (unit === "MMSCFD") return (value * 1e6 / FT3_PER_M3) / 24 / vm;
  return NaN;
}

function fromKmolPerHour(value, unit, vm) {
  if (unit === "NmL/min") return value * vm * 1e6 / 60;
  if (unit === "Nm³/h") return value * vm;
  if (unit === "kmol/h") return value;
  if (unit === "MMSCFD") return value * vm * 24 * FT3_PER_M3 / 1e6;
  return NaN;
}

function formatNumber(value) {
  if (!Number.isFinite(value)) return "—";
  if (value === 0) return "0";
  const abs = Math.abs(value);
  if (abs >= 1e6 || abs < 1e-4) return value.toExponential(6);
  return new Intl.NumberFormat("ja-JP", { maximumSignificantDigits: 8 }).format(value);
}

function update() {
  const input = Number(valueEl.value);
  const tempC = Number(tempEl.value);
  const pressure = Number(pressureEl.value);
  const valid = Number.isFinite(input) && Number.isFinite(tempC) && tempC > -273.15 && Number.isFinite(pressure) && pressure > 0;

  errorEl.hidden = valid;
  errorEl.textContent = "温度は -273.15 °C より高く、絶対圧力は 0 kPa より大きい値を入力してください。";

  if (!valid) {
    molarVolumeEl.textContent = "";
    resultsEl.innerHTML = UNITS.map(unit => `<article class="result"><div class="result-unit">${unit}</div><div class="result-value">—</div></article>`).join("");
    return;
  }

  const vm = molarVolume(tempC, pressure);
  const base = toKmolPerHour(input, unitEl.value, vm);
  molarVolumeEl.innerHTML = `理想気体モル体積：<strong>${formatNumber(vm)} m³/kmol</strong>`;
  resultsEl.innerHTML = UNITS.map(unit => `
    <article class="result ${unit === unitEl.value ? "active" : ""}">
      <div class="result-unit">${unit}</div>
      <div class="result-value">${formatNumber(fromKmolPerHour(base, unit, vm))}</div>
    </article>`).join("");
}

[valueEl, unitEl, tempEl, pressureEl].forEach(el => el.addEventListener("input", update));
document.querySelectorAll("[data-t]").forEach(button => button.addEventListener("click", () => {
  tempEl.value = button.dataset.t;
  pressureEl.value = button.dataset.p;
  update();
}));

let installPrompt;
window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;
  $("installButton").hidden = false;
});
$("installButton").addEventListener("click", async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  $("installButton").hidden = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js"));
}
update();
