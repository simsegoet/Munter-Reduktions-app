# Munter Reduktionsrechner

Einfache deutsche PWA ohne UI-Framework, Konto, Datenbank oder externe Laufzeitdienste. Die Rechnung läuft auf dem Gerät. Eingaben werden nicht gespeichert.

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

## Offline testen

Auf „Offline bereit“ warten. In Chrome/Edge mit F12 die Entwicklertools öffnen, unter Netzwerk „Offline“ wählen und die Seite neu laden. Angaben eingeben und Ergebnis prüfen. Für Layoutprüfungen Strg+Umschalt+M verwenden.

Die lokale Adresse ist nur auf diesem Computer erreichbar. Für die Installation auf Android/iPhone den Inhalt von `public` auf einem HTTPS-Webhost bereitstellen. Auf Android in Chrome „App installieren“ bzw. „Zum Startbildschirm hinzufügen“ wählen; auf iPhone über das Teilen-Menü zum Home-Bildschirm hinzufügen. Es ist kein App-Store-Eintrag nötig. Auf dem Telefon anschließend vollständig schließen und im Flugmodus erneut öffnen.

Service Worker benötigen HTTPS oder localhost. Eine gewöhnliche HTTP-LAN-Adresse oder das direkte Öffnen von index.html reicht für Offline-Installation nicht aus.

## Änderungen veröffentlichen

Nach `npm run build` die Dateien aus `public` gemeinsam veröffentlichen. Bei jeder Änderung an gecachten Dateien die Cache-Version in `public/sw.js` erhöhen. Der Browser lädt die neue Version online; sie wird nach Schließen aller offenen App-Fenster aktiviert. Der Service Worker ersetzt während einer laufenden Beurteilung nicht den Programmstand.

## Regeln

- Gefahrenstufen 1/2/3/4 ergeben Ausgangspotential 2/4/8/16.
- Das Zahlenfeld erlaubt eigene positive Werte einschließlich Dezimalzahlen. Die Prognosestufe bleibt getrennt sichtbar.
- Faktoren gemäß der bereitgestellten Grafik; die mit „oder“ verbundenen Faktoren 1–3, 4–6 und 8–10 sind jeweils Alternativen. Nr. 7 ist separat wählbar.
- Bei nassem Schnee werden Nr. 4–7 abgewählt und gesperrt.
- Bei Prognosestufe 3 ist ein erstklassiger Faktor erforderlich, auch nach manueller Potentialabsenkung.
- Stufe 4 zeigt eine rechnerische Fortführung mit eigenem Anwendungshinweis und keine positive Bewertung des Kriteriums.
- „Um 35°“ ist aus der Vorlage übernommen. Keine zusätzliche Winkelgrenze wird erfunden.
- Die Auswahl von Faktoren und die manuelle Anpassung werden nicht fachlich durch die App beurteilt.

Die Berechnung ersetzt weder den vollständigen Lawinenlagebericht noch die Beurteilung vor Ort. Ein Wert ≤ 1 bedeutet keine Sicherheitsgarantie.

Referenzen (online): [SAC – Reduktionsmethode](https://www.sac-cas.ch/de/die-alpen/reduktionsmethode-ein-neues-werkzeug-zur-beurteilung-der-lawinengefahr-14303/), [bergundsteigen – Potential 2:4:8:16, S. 65](https://assets.bergundsteigen.com/2024/05/bergundsteigen-93-2015-4.pdf).
