// Hier eigene Meldungen eintragen: eine Zeichenkette pro Zeile, jeweils mit Komma.
// Die Kategorien ändern nicht den methodischen Grenzwert von 1.
export const messagePools = {
  below09: [
    "Fix gehst du rauf",
    "Ich würde",
    "Kannst nichtmal wegsprengen"
  ],
  from09To12: [
    "Nur bei Asa Akira faceshoot pow",
    "Stefan würds ohne machen (Pieps u. Helm)",
    "Fifty fifty"
  ],
  above12: [
    "Bua siggst nit dos der schwonger isch",
    "Du gfackerte Hurn bleibscht do"
    
  ]
};

export function messageCategory(risk) {
  return risk < 0.9 ? "below09" : risk <= 1.2 ? "from09To12" : "above12";
}

export function pickMessage(risk, random = Math.random) {
  const pool = messagePools[messageCategory(risk)].filter(message => message.trim());
  return pool.length ? pool[Math.floor(random() * pool.length)] : "Kein Hinweistext hinterlegt.";
}
