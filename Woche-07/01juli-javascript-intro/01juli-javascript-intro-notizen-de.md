# Lehrer-Notizen: JavaScript-Einstieg

## Kurze Zusammenfassung der Hauptpunkte

- JavaScript ergänzt HTML und CSS um Verhalten und Logik.
- Im Browser reagiert JavaScript auf Ereignisse wie Klicks oder Eingaben.
- JavaScript kann Inhalte im DOM finden und verändern.
- Für den Einstieg reichen Browser, DevTools und ein Code-Editor.
- Die Browser-Konsole ist das wichtigste Werkzeug für erste Tests und Fehlersuche.
- JavaScript kann direkt im HTML oder über eine externe Datei mit `<script>` eingebunden werden.
- Ein externes Skript ist meist übersichtlicher als JavaScript direkt im HTML.
- `defer` oder ein Skript am Ende von `<body>` hilft dabei, dass HTML-Elemente vor dem Skript geladen sind.

## Code-Zusammenfassung

- HTML: JavaScript wird mit dem `<script>`-Element eingebunden.
- HTML: Ein externes Skript wird z. B. mit `<script src="script.js"></script>` geladen.
- JavaScript: `console.log()` gibt Werte in der Konsole aus.
- JavaScript: `document.getElementById()` findet ein HTML-Element über seine ID.
- JavaScript: `textContent` ändert sichtbaren Text im Dokument.
- JavaScript: `addEventListener("click", ...)` verbindet einen Klick mit einer Reaktion.

## Verständnisfragen

1. Welche Aufgabe hat JavaScript im Unterschied zu HTML und CSS?
   - JavaScript ist die Programmieresprache des Internets

2. Warum ist eine externe JavaScript-Datei oft sinnvoller als Code direkt im HTML?
   - Wegen "Separation of concern"

3. Wofür benutzt du `console.log()` in den ersten Übungen?
   - Ergebnisse sofort sehen
   - Debugging - Fehler schneller erkennen und beheben.

4. Was passiert, wenn JavaScript ein Element über `document.getElementById()` findet?

5. Warum ist die Position des `<script>`-Tags oder das Attribut `defer` wichtig?
   - beeinflusst die Ladezeit des Wesites
