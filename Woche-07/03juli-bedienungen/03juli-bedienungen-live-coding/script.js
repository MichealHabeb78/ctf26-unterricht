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
let speicherFrei = true;

//speicherFrei = false;

if (speicherFrei) {
  console.log("Genug Speicherplatz vorhanden.");
}

// console.log("Ende von Program");

// -------------------------------------------------------------
// 2) if mit else
// -------------------------------------------------------------
// Syntax: if (bedingung) { ... } else { ... }
// Nutze das, wenn es genau zwei Wege gibt: erlaubt / nicht erlaubt.

let beunutzerIstAdmin = false;

if (beunutzerIstAdmin) {
  console.log("Zugriff auf Serververwaltung erlaubt.");
} else {
  console.log("Zugriff verweigert.");
}
// -------------------------------------------------------------
// 3) if / else if / else
// -------------------------------------------------------------
// Syntax: if (bedingung1) { ... } else if (bedingung2) { ... } else { ... }
// Nutze das fuer mehrere Klassen oder Stufen (z. B. niedrig/mittel/hoch).
// Wichtig: Die erste passende Bedingung gewinnt.

let cpuLast = 82;

if (cpuLast < 50) {
  console.log("CPU-Auslastung ist niedrig");
} else if (cpuLast < 80) {
  console.log("CPU-Auslastung ist mittel.");
} else {
  console.log("CPU-Auslastung ist hoch.");
}

// -------------------------------------------------------------
// 4) Vergleichsoperatoren und strenger Vergleich
// -------------------------------------------------------------
// Syntax: if (wert === vergleichswert) { ... }
// Empfehlung: Nutze fast immer === statt ==, damit Typ und Wert passen muessen.
let port = 443;

if (port === 443) {
  console.log("HTTPS-Port erkannt.");
}
// Syntax: if (wert < grenzwert) { ... }
// Typischer Einsatz: Schwellwerte wie Speicherplatz, Temperatur, Last.

let freieFestplatteGB = 12;

if (freieFestplatteGB < 20) {
  console.warn("Warnung: Wenig Speicherplatz verfügbar.");
}

// Syntax: if (wert >= grenzwert) { ... }
// Typischer Einsatz: ab einem Grenzwert soll eine Meldung erscheinen.
let aktiveSitzungen = 5;

if (aktiveSitzungen >= 5) {
  console.log("Viele aktive Sitzungen auf dem Server.");
}

// Syntax: ausdruck1 == ausdruck2, ausdruck1 === ausdruck2
// == wandelt ggf. Typen um, === vergleicht strikt.
console.log("5 == '5' ->", 5 == "5");
console.log("5 === '5' ->", 5 === "5"); // empfohlen

// -------------------------------------------------------------
// 5) Logische Operatoren: &&, ||, !
// -------------------------------------------------------------
// Syntax: if (bedingungA && bedingungB) { ... }
// Nutze das, wenn ALLE Bedingungen gleichzeitig gelten muessen.
let serverOnline = true;
let adminCheck = true;

if (serverOnline && adminCheck) {
  console.log("Admin darf auf den Server zugreifen.");
}

let hatBankKarte = true;
let hatKarteCode = true;

if (hatBankKarte && hatKarteCode) {
  console.log("Du darfst Geld von Automat ausziehen");
}

// Syntax: if (bedingungA || bedingungB) { ... }
// Nutze das, wenn mindestens eine Bedingung reicht.
let benutzerIstSupport = true;
let benutzerIstAdmin2 = false;

if (benutzerIstAdmin2 || benutzerIstSupport) {
  console.log("Zugriff auf Supportbereich erlaubt.");
}

// Syntax: if (!bedingung) { ... }
// Nutze das, um auf den Gegenfall zu pruefen (z. B. nicht im Wartungsmodus).

let wartungsmodusAktiv = false;

if (!wartungsmodusAktiv) {
  console.log("System ist normal verfügbar.");
}

let isAdmin = false;

if (!isAdmin) {
  console.log("Du bist keine Admin");
}

// Syntax: if (a && b && !c) { ... }
// Realistisch bei Monitoring: mehrere Checks in einer Entscheidung.

let cpuLastStatus = 72;

if (serverOnline && cpuLastStatus < 80 && !wartungsmodusAktiv) {
  console.log("System läuft stabil.");
}

// Syntax: if ((a || b) && c) { ... }
// Setze Klammern, wenn du || und && mischst, damit die Logik klar bleibt.
let istAdmin = true;
let istSupport = true;
let serverOnline2 = true;

if ((istAdmin || istSupport) && serverOnline2) {
  console.log("Zugriff möglich.");
}

// -------------------------------------------------------------
// 6) Einfache Verschachtelung
// -------------------------------------------------------------
// Syntax: if (a) { if (b) { ... } }
// Nutze Verschachtelung, wenn die zweite Pruefung nur Sinn ergibt,
// nachdem die erste bereits TRUE war.
let serverOnline3 = true;
let benutzerIstAdmin3 = true;

if (serverOnline3) {
  if (benutzerIstAdmin3) {
    console.log("Zugriff auf Servereinstellungen erlaubt.");
  }
}

// Syntax: if (a) { if (b) { if (c) { ... } } }
// Didaktisch gut fuer Ablaufdenken, in realem Code aber sparsam einsetzen.
let serverOnline4 = true;
let benutzerIstAdmin4 = true;
let dienstInstalliert = true;

if (serverOnline4) {
  if (benutzerIstAdmin4) {
    if (dienstInstalliert) {
      console.log("Dienst kann verwaltet werden.");
    }
  }
}

// Syntax: if (a) { if (b) { ... } else { ... } } else { ... }
// Sinnvoll, wenn pro Ebene unterschiedliche Rueckmeldungen noetig sind.
let serverOnline5 = true;
let benutzerIstAdmin5 = false;

if (serverOnline5) {
  console.log("Server ist erreichbar.");

  if (benutzerIstAdmin5) {
    console.log("Adminrechte vorhanden.");
  } else {
    console.log("Keine Adminrechte.");
  }
} else {
  console.log("Server ist nicht erreichbar.");
}

// Syntax: if (a) { if (b) { if (c) { ... } else { ... } } else { ... } } else { ... }
// Reihenfolge ist fachlich wichtig: Erreichbarkeit -> Benutzer -> Passwort.
let serverOnline6 = true;
let benutzerGefunden = true;
let passwortKorrekt = true;

if (serverOnline6) {
  if (benutzerGefunden) {
    if (passwortKorrekt) {
      console.log("Anmeldung erfolgreich.");
    } else {
      console.log("Passwort ist falsch.");
    }
  } else {
    console.log("Benutzer existiert nicht.");
  }
} else {
  console.log("Server ist derzeit nicht erreichbar.");
}

// -------------------------------------------------------------
// 7) for- und while-Schleifen
// -------------------------------------------------------------
// Syntax: for (let i = start; i <= ende; i++) { ... }
// Nutze for, wenn Start, Ende und Schritt klar sind.

// Syntax: for (let i = start; i <= ende; i++) { ... }

// 5 mal Console Log ausführen
// Manuel
console.log("Info");
console.log("Info");
console.log("Info");
console.log("Info");
console.log("Info");
// mit for-schleife
/*
Das bedeutet:

1. `let i = 1` → Start bei 1
2. `i <= 5` → solange `i` kleiner oder gleich 5 ist, läuft die Schleife
3. `i++` → nach jedem Durchlauf wird `i` um 1 erhöht
*/
for (let i = 1; i <= 100; i++) {
  console.log("Durchlauf Nummer", i);
}

// Syntax: while (bedingung) { ...; veraenderung; }
// Nutze while, wenn die Anzahl nicht im Schleifenkopf festgelegt ist.
// Achtung: Veraenderung im Block nicht vergessen (sonst Endlosschleife).

let zaehler = 3;

while (zaehler <= 5) {
  console.log("Wert: " + zaehler);
  zaehler++;
}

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
