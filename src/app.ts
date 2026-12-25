import { calculate, factors, potentials } from "./calculator.js";
import { messageCategory, pickMessage } from "./messages.js";

let lastMessageCategory = "";
let currentMessage = "";

const level = document.querySelector("select");
const potential = [...document.querySelectorAll("input")].find(el => el.id === "potential");
const wet = [...document.querySelectorAll("input")].find(el => el.id === "wet");
const restore = [...document.querySelectorAll("button")].find(el => el.id === "restore");
const decrease = [...document.querySelectorAll("button")].find(el => el.id === "decrease");
const increase = [...document.querySelectorAll("button")].find(el => el.id === "increase");
const text = (id, value) => { document.getElementById(id).textContent = value; };
const format = value => new Intl.NumberFormat("de-DE", { maximumFractionDigits: 4 }).format(value);
const checkboxes = () => [...document.querySelectorAll("input")].filter(el => el.name === "factor");

for (const factor of factors) {
  const label = document.createElement("label");
  label.className = "factor";
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.name = "factor";
  checkbox.value = String(factor.id);
  checkbox.dataset.group = factor.group;
  checkbox.setAttribute("aria-label", `Nr. ${factor.id}: ${factor.label}, RF ${factor.value}`);
  const description = document.createElement("span");
  description.textContent = `${factor.id}. ${factor.label}`;
  const badge = document.createElement("strong");
  badge.className = "badge";
  badge.textContent = `RF ${factor.value}`;
  label.append(checkbox, description, badge);
  document.getElementById(`${factor.group}-options`).append(label);
  checkbox.addEventListener("change", () => {
    if (checkbox.checked && factor.group !== "frequent") {
      for (const other of checkboxes()) {
        if (other !== checkbox && other.dataset.group === factor.group) other.checked = false;
      }
    }
    update();
  });
}

function update() {
  const danger = Number(level.value);
  const value = potential.value === "" ? NaN : potential.valueAsNumber;
  const base = potentials[danger];
  const canAdjust = Boolean(danger) && Number.isFinite(value) && value > 0;
  increase.disabled = !canAdjust;
  decrease.disabled = !canAdjust || value <= 1;
  text("forecast-value", danger ? `Gefahrenpotential laut Prognosestufe: ${base}` : "Gefahrenpotential: noch nicht gewählt");
  if (!danger) {
    text("adjustment", "Zuerst die Gefahrenstufe auswählen.");
  } else if (!Number.isFinite(value) || value <= 0) {
    text("adjustment", "Bitte eine Zahl größer als 0 eingeben.");
  } else {
    const difference = value - base;
    text("adjustment", difference === 0 ? "Unveränderter Ausgangswert." : `${difference > 0 ? "Erhöht" : "Abgesenkt"} um ${format(Math.abs(difference))} gegenüber dem Ausgangswert ${base}.`);
  }
  const ids = checkboxes().filter(el => el.checked).map(el => Number(el.value));
  const result = calculate(danger, value, ids, wet.checked);
  const errorList = document.getElementById("errors");
  errorList.replaceChildren();
  for (const error of result.errors) {
    const item = document.createElement("li");
    item.textContent = error;
    errorList.append(item);
  }
  document.getElementById("level-four").hidden = danger !== 4;
  if (result.risk === null) {
    text("result-value", "—");
    text("formula", "Bitte die Angaben vervollständigen.");
    text("verdict", "");
    lastMessageCategory = "";
    return;
  }
  // Kleine positive Werte nicht irreführend als Null anzeigen.
  text("result-value", result.risk < 0.0001 ? "< 0,0001" : format(result.risk));
  const divisor = result.selected.map(f => f.value).join(" × ") || "1";
  text("formula", `${format(value)} ÷ (${divisor}) = Restrisiko · RF-Produkt: ${result.product}`);
  const category = messageCategory(result.risk);
  if (category !== lastMessageCategory) {
    currentMessage = pickMessage(result.risk);
    lastMessageCategory = category;
  }
  text("verdict", currentMessage);
}

level.addEventListener("change", () => {
  potential.disabled = !level.value;
  restore.disabled = !level.value;
  potential.value = level.value ? String(potentials[Number(level.value)]) : "";
  update();
});
potential.addEventListener("input", update);
for (const [index, button] of [decrease, increase].entries()) {
  button.addEventListener("click", () => {
    if (button.disabled) return;
    potential.value = String(Number((potential.valueAsNumber + (index === 0 ? -1 : 1)).toFixed(10)));
    update();
  });
}
restore.addEventListener("click", () => {
  potential.value = String(potentials[Number(level.value)]);
  update();
});
wet.addEventListener("change", () => {
  for (const checkbox of checkboxes()) {
    if (["aspect", "frequent"].includes(checkbox.dataset.group)) {
      checkbox.disabled = wet.checked;
      if (wet.checked) checkbox.checked = false;
    }
  }
  update();
});
document.querySelector("form").addEventListener("submit", event => event.preventDefault());
// Keine veraltete Beurteilung aus der Browser-Formularwiederherstellung übernehmen.
document.querySelector("form").reset();
update();

async function prepareOffline() {
  if (!("serviceWorker" in navigator)) {
    text("offline-status", "Offline-Speicherung wird von diesem Browser nicht unterstützt.");
    return;
  }
  try {
    await navigator.serviceWorker.register("./sw.js");
    await navigator.serviceWorker.ready;
    text("offline-status", "Offline bereit · kein Prognoseabruf");
  } catch {
    text("offline-status", "Offline-Speicherung fehlgeschlagen. Bitte online neu laden (HTTPS oder localhost erforderlich).");
  }
}
prepareOffline();
