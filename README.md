# Munter Reduktionsrechner


## Lokal starten

1. Node.js LTS installieren (enthält npm).
2. Im VS-Code-Terminal im Projektordner ausführen:

```powershell
npm install
npm run build
npm test
npm run dev
```

Anschließend http://localhost:5173 öffnen. Die erzeugten JavaScript-Dateien liegen bereits in `public`, daher funktioniert der erste Start auch ohne Build mit `node server.mjs`.

`src/app.ts` enthält die Oberfläche, `src/calculator.ts` die Berechnung. Nach Änderungen an TypeScript `npm run build` ausführen und die Seite neu laden. Keine VS-Code-Erweiterung erforderlich.




## Methode

- Gefahrenstufen 1/2/3/4 ergeben Ausgangspotential 2/4/8/16.
- Das Zahlenfeld erlaubt eigene positive Werte einschließlich Dezimalzahlen. Die Prognosestufe bleibt getrennt sichtbar.
- Bei nassem Schnee werden sekundäre Reduktionsfaktoren abgewählt und gesperrt.
- Bei Prognosestufe 3 ist ein erstklassiger Faktor erforderlich, auch nach manueller Potentialabsenkung.
- Stufe 4 zeigt eine rechnerische Fortführung mit eigenem Anwendungshinweis und keine positive Bewertung des Kriteriums.
- Die Auswahl von Faktoren und die manuelle Anpassung werden nicht fachlich durch die App beurteilt.

Die Berechnung ersetzt weder den vollständigen Lawinenlagebericht noch die Beurteilung vor Ort. Ein Wert ≤ 1 bedeutet keine Sicherheitsgarantie.

Referenzen (online): [SAC – Reduktionsmethode](https://www.sac-cas.ch/de/die-alpen/reduktionsmethode-ein-neues-werkzeug-zur-beurteilung-der-lawinengefahr-14303/), [bergundsteigen – Potential 2:4:8:16, S. 65](https://assets.bergundsteigen.com/2024/05/bergundsteigen-93-2015-4.pdf).
