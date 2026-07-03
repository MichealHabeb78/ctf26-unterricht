# Wichtige Punkte: Funktionen, Arrow Functions und Scope

## SMART-Ziele

1. Bis zum Ende der Lektion kannst du mindestens drei Funktionen korrekt definieren und aufrufen und den Unterschied zwischen Definition und Aufruf erklären.
2. Bis zum Ende der Stunde kannst du Funktionen mit Parametern schreiben und bei mindestens drei Beispielen einen sinnvollen Rückgabewert mit `return` nutzen.
3. Bis zum Ende der Lektion kannst du den Unterschied zwischen direktem Code und wiederverwendbarem Code an einem eigenen Beispiel mit Funktion begründen.
4. Bis zum Ende der Stunde kannst du einfache Arrow Functions in der Grundsyntax schreiben und typische Unterschiede zu klassischen Funktionen benennen.
5. Bis zum Ende der Lektion kannst du globalen, lokalen und Block-Scope in Beispielen erkennen und erklären, welche Variablen an welcher Stelle sichtbar sind.

## Wichtige Punkte

- Funktionen kapseln Logik: einmal definieren, mehrfach aufrufen.
- Eine Funktionsdefinition wird nicht automatisch ausgeführt, erst der Aufruf startet sie.
- Parameter sind Platzhalter; Argumente sind die konkreten Werte beim Aufruf.
- `return` gibt ein Ergebnis zurück, `console.log()` zeigt nur an.
- Ohne `return` liefert eine Funktion standardmäßig `undefined`.
- Wiederverwendbarer Code mit Funktionen ist wartbarer als mehrfacher direkter Code.
- Arrow Functions nutzen `=>` und sind für kurze Funktionen oft kompakt.
- Bei Arrow Functions mit `{ ... }` ist `return` für Rückgabewerte meist nötig.
- Arrow Functions haben kein eigenes `this` und kein eigenes `arguments`.
- Scope regelt Sichtbarkeit: global, lokal (Funktions-Scope), Block-Scope.
- `let` und `const` sind block-sichtbar und sollten vor Verwendung deklariert werden.

## Code-Kurzübersicht

- Klassische Funktion: `function name() { ... }`
- Aufruf: `name()`
- Parameter/Argumente: `function f(a, b) { ... }` und `f(3, 4)`
- Rückgabewert: `return ...`
- Arrow Function: `const f = (a, b) => a + b`
- Scope-Beispiele mit Funktion, `if`-Block und `let`/`const`

## 5 Verständnisfragen

1. Warum wird eine Funktion durch die Definition allein noch nicht ausgeführt?
2. Was ist der Unterschied zwischen einem Parameter und einem Argument?
3. Warum kann `console.log()` keinen Rückgabewert für weitere Berechnungen ersetzen?
4. Wann ist eine Arrow Function praktisch und wann eher eine klassische Funktion?
5. Warum ist es wichtig, Variablen nur so sichtbar wie nötig zu machen?
