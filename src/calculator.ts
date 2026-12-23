export const potentials = [0, 2, 4, 8, 16];

export const factors = [
  { id: 1, group: "slope", value: 2, label: "Steilste Hangpartie 35–39° (weniger als 40°)" },
  { id: 2, group: "slope", value: 3, label: "Steilste Hangpartie um 35°" },
  { id: 3, group: "slope", value: 4, label: "Steilste Hangpartie 30–34° (weniger als 35°)" },
  { id: 4, group: "aspect", value: 2, label: "Verzicht auf Sektor NORD: NW (inkl.) – N – NO (inkl.)" },
  { id: 5, group: "aspect", value: 3, label: "Verzicht auf nördliche Hälfte: WNW (inkl.) – N – OSO (inkl.)" },
  { id: 6, group: "aspect", value: 4, label: "Verzicht auf die im Lawinenlagebericht genannten kritischen Hang- und Höhenlagen" },
  { id: 7, group: "frequent", value: 2, label: "Ständig befahrene Hänge, z. B. Freeridehang" },
  { id: 8, group: "people", value: 2, label: "Große Gruppe mit Entlastungsabständen (über 4 Personen)" },
  { id: 9, group: "people", value: 2, label: "Kleine Gruppe (2–4 Personen)" },
  { id: 10, group: "people", value: 3, label: "Kleine Gruppe mit Abständen (2–4 Personen)" }
];

// Reine Berechnung: unabhängig von Oberfläche und Internetverbindung.
export function calculate(level, potential, selectedIds, wet) {
  const errors = [];
  if (!Number.isInteger(level) || level < 1 || level > 4) {
    errors.push("Bitte zuerst die Gefahrenstufe laut Lawinenlagebericht wählen.");
  }
  if (!Number.isFinite(potential) || potential <= 0) {
    errors.push("Das Gefahrenpotential muss eine Zahl größer als 0 sein.");
  }
  const selected = factors.filter(f => selectedIds.includes(f.id));
  if (selectedIds.some(id => !factors.some(f => f.id === id))) {
    errors.push("Unbekannter Reduktionsfaktor.");
  }
  for (const group of ["slope", "aspect", "people"]) {
    if (selected.filter(f => f.group === group).length > 1) {
      errors.push("Bitte pro Alternativgruppe nur einen Faktor auswählen.");
    }
  }
  if (wet && selected.some(f => f.group === "aspect" || f.group === "frequent")) {
    errors.push("Bei nassem Schnee sind zweitklassige Reduktionsfaktoren ungültig.");
  }
  if (level === 3 && !selected.some(f => f.group === "slope")) {
    errors.push("Bei ERHEBLICH ist ein erstklassiger Reduktionsfaktor erforderlich.");
  }
  const product = selected.reduce((total, f) => total * f.value, 1);
  const risk = errors.length ? null : potential / product;
  return { errors, selected, product, risk };
}
