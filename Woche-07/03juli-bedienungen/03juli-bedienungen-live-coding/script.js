// Live-Coding 03juli: Bedingungen, Programmfluss und Schleifen
// Lernziel: Du sollst am Code selbst erkennen, WANN du welche Struktur einsetzt.
// Merkhilfe kurz:
// - if: genau ein Fall soll bei "wahr" reagieren
// - if/else: zwei klare Gegenfaelle
// - if/else if/else: mehrere moegliche Zustaende
// - for: feste oder gut abschaetzbare Anzahl an Wiederholungen
// - while: Wiederholung solange Bedingung gilt (Anzahl vorher unklar)


// -------------------------------------------------------------
// 1) Einfache if-Anweisung
// -------------------------------------------------------------
// Syntax: if (bedingung) { ... }
// Nutze das, wenn nur bei TRUE etwas passieren soll.
// Bei FALSE wird einfach nichts gemacht.


// -------------------------------------------------------------
// 2) if mit else
// -------------------------------------------------------------
// Syntax: if (bedingung) { ... } else { ... }
// Nutze das, wenn es genau zwei Wege gibt: erlaubt / nicht erlaubt.


// -------------------------------------------------------------
// 3) if / else if / else
// -------------------------------------------------------------
// Syntax: if (bedingung1) { ... } else if (bedingung2) { ... } else { ... }
// Nutze das fuer mehrere Klassen oder Stufen (z. B. niedrig/mittel/hoch).
// Wichtig: Die erste passende Bedingung gewinnt.


// -------------------------------------------------------------
// 4) Vergleichsoperatoren und strenger Vergleich
// -------------------------------------------------------------
// Syntax: if (wert === vergleichswert) { ... }
// Empfehlung: Nutze fast immer === statt ==, damit Typ und Wert passen muessen.


// Syntax: if (wert < grenzwert) { ... }
// Typischer Einsatz: Schwellwerte wie Speicherplatz, Temperatur, Last.


// Syntax: if (wert >= grenzwert) { ... }
// Typischer Einsatz: ab einem Grenzwert soll eine Meldung erscheinen.


// Syntax: ausdruck1 == ausdruck2, ausdruck1 === ausdruck2
// == wandelt ggf. Typen um, === vergleicht strikt.

// -------------------------------------------------------------
// 5) Logische Operatoren: &&, ||, !
// -------------------------------------------------------------
// Syntax: if (bedingungA && bedingungB) { ... }
// Nutze das, wenn ALLE Bedingungen gleichzeitig gelten muessen.


// Syntax: if (bedingungA || bedingungB) { ... }
// Nutze das, wenn mindestens eine Bedingung reicht.


// Syntax: if (!bedingung) { ... }
// Nutze das, um auf den Gegenfall zu pruefen (z. B. nicht im Wartungsmodus).


// Syntax: if (a && b && !c) { ... }
// Realistisch bei Monitoring: mehrere Checks in einer Entscheidung.


// Syntax: if ((a || b) && c) { ... }
// Setze Klammern, wenn du || und && mischst, damit die Logik klar bleibt.


// -------------------------------------------------------------
// 6) Einfache Verschachtelung
// -------------------------------------------------------------
// Syntax: if (a) { if (b) { ... } }
// Nutze Verschachtelung, wenn die zweite Pruefung nur Sinn ergibt,
// nachdem die erste bereits TRUE war.


// Syntax: if (a) { if (b) { if (c) { ... } } }
// Didaktisch gut fuer Ablaufdenken, in realem Code aber sparsam einsetzen.


// Syntax: if (a) { if (b) { ... } else { ... } } else { ... }
// Sinnvoll, wenn pro Ebene unterschiedliche Rueckmeldungen noetig sind.



// Syntax: if (a) { if (b) { if (c) { ... } else { ... } } else { ... } } else { ... }
// Reihenfolge ist fachlich wichtig: Erreichbarkeit -> Benutzer -> Passwort.


// -------------------------------------------------------------
// 7) for- und while-Schleifen
// -------------------------------------------------------------
// Syntax: for (let i = start; i <= ende; i++) { ... }
// Nutze for, wenn Start, Ende und Schritt klar sind.

// Syntax: for (let i = start; i <= ende; i++) { ... }

// Syntax: while (bedingung) { ...; veraenderung; }
// Nutze while, wenn die Anzahl nicht im Schleifenkopf festgelegt ist.
// Achtung: Veraenderung im Block nicht vergessen (sonst Endlosschleife).


// Syntax: for (let i = start; i <= ende; i++) { ... }

// Syntax: let versuch = 1; while (versuch <= maxVersuche) { ...; versuch++; }


// Syntax: for (let i = 1; i <= n; i++) { ... }

// -------------------------------------------------------------
// 8) Schleifen mit Arrays
// -------------------------------------------------------------
// Syntax: for (let i = 0; i < array.length; i++) { ... }
// Standardmuster: i startet bei 0 und laeuft bis < array.length.


// Syntax: for (let i = 0; i < array.length; i++) { ... }


// Syntax: for (let i = 0; i < array.length; i++) { if (bedingung) { ... } }
// Nur Werte ueber Schwellwert werden gemeldet.


// Syntax: for (let i = 0; i < array.length; i++) { ... }


// Syntax: for (let i = 0; i < array.length; i++) { if (wert < grenzwert) { ... } }


// Syntax: let zaehler = 0; for (let i = 0; i < array.length; i++) { if (treffer) { zaehler++; } }
// Muster: Zaehler initialisieren und bei Treffer erhoehen.



// Syntax: let versuch = 1; while (versuch <= maxVersuche) { ...; versuch++; }


// Syntax: for (let i = 0; i < array.length; i++) { ... }


// Syntax: for (let i = 0; i < array.length; i++) { if (a || b) { ... } }


// Syntax: let summe = 0; for (let i = 0; i < array.length; i++) { summe += array[i]; }



// Syntax: for (let i = 0; i < array.length; i++) { if (status === "gesperrt") { ... } }


// Optionale kurze Ausgabe auf der Seite, der Hauptfokus bleibt die Konsole.
