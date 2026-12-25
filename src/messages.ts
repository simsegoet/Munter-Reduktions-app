// Hier eigene Meldungen eintragen: eine Zeichenkette pro Zeile, jeweils mit Komma.
// Die Kategorien ändern nicht den methodischen Grenzwert von 1.
export const messagePools = {
  below09: [
    "Rechenwert unter 0,9. Die Beurteilung vor Ort bleibt entscheidend.",
    "Unter 0,9 gerechnet – Bedingungen und Eingaben weiterhin sorgfältig prüfen.",
    "Der Rechenwert liegt unter 0,9. Eine Sicherheitsgarantie ist das nicht."
  ],
  from09To12: [
    "Rechenwert zwischen 0,9 und 1,2. Auf den genauen Wert und die Bedingungen achten.",
    "Nahe am Grenzwert 1: Eingaben und Einschätzung sorgfältig überprüfen.",
    "Der Wert liegt zwischen 0,9 und 1,2. Die Lage vor Ort bleibt entscheidend."
  ],
  above12: [
    "Rechenwert über 1,2. Die aktuelle Einschätzung erneut prüfen.",
    "Über 1,2 gerechnet – das numerische Kriterium ≤ 1 ist nicht erfüllt.",
    "Der Rechenwert liegt über 1,2. Die Zahl ersetzt keine Beurteilung vor Ort."
  ]
};

export function messageCategory(risk) {
  return risk < 0.9 ? "below09" : risk <= 1.2 ? "from09To12" : "above12";
}

export function pickMessage(risk, random = Math.random) {
  const pool = messagePools[messageCategory(risk)].filter(message => message.trim());
  return pool.length ? pool[Math.floor(random() * pool.length)] : "Kein Hinweistext hinterlegt.";
}
