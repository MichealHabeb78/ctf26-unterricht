// Startsignal: zeigt direkt, dass das Skript korrekt geladen wurde.
console.log("Datentypen-Demo geladen.");

console.log("=== Live-Demo gestartet ===");

// ---------------------------------------------------------------
// 1) Variablen: let und const
// ---------------------------------------------------------------
// const: stabile Bindung, keine Neuzuweisung erlaubt.

const vorname = "Ndimofor"; // erstellen von variabeln mit "const"

console.log("vorname(const):", vorname);

const herkunft = "Kamerun";
const geburtsdatum = 1988;

// vorname = "Aretas"; // const Variabeln eine Neuzuweisung = geht nicht!

// let: Wert darf sich im Ablauf ändern.
let punktestand = 10; // Deklaration und Werte geben

punktestand = 20;

console.log("puktestand (let):", punktestand);

// ---------------------------------------------------------------
// 2) Datentypen + typeof
// ---------------------------------------------------------------
/*
- String 
- Number
- Boolean
- null
- undefined
*/

// string
let alterAlsText = "18";

// number
let alterAlsZahl = 18;

// boolean
let istAktiv = true;

// null
let bewusstLeer = null;

// undefined
let nochKeinWert;

// normal console log
console.log("Alter Als Text:", alterAlsText);
console.log("Alter Als Zahl:", alterAlsZahl);

// console mit typeof
console.log("Typ von alterAlsText:", typeof alterAlsText); // string
console.log("Typ von alterAlsZahl:", typeof alterAlsZahl); // number
console.log("Typ von istAktiv:", typeof istAktiv); // boolean
console.log("Typ von bewusstLeer:", typeof bewusstLeer); // object (bekannter JS-Sonderfall)
console.log("Typ von nochKeinWert:", typeof nochKeinWert); // undefined

// ---------------------------------------------------------------
// 3) String-Arbeit (wie in den Notizen)
// ---------------------------------------------------------------

const ersteName = "Ndimofor";
const nachname = "Aretas";

// String-Verkettung mit +

const vollerNameMitPlus = ersteName + " " + nachname;

console.log("Voller Name mit Plus:", vollerNameMitPlus);

// Template Literal (modern und gut lesbar)

const vollerNameMitTemplate = `${ersteName} ${nachname}`;

console.log("Mit template:", vollerNameMitTemplate);

// Häufige String-Werkzeuge
const email = "max@example.com";
const wort = "JavaScript";
const eingabe = "   Hallo   ";

// Länge eines strings - VARIABELNAME.length
console.log("Länge", wort.length);

// String Groß- oder Kleinschreiben
// Große Buchstaben - VARIABELNAME.toUpperCase()
console.log("Uppercase:", wort.toUpperCase());
// Kleine Buchstaben - VARIABELNAME.toLowerCase()
console.log("Lowercase:", wort.toLowerCase());

// Teile eines String - VARIABELNAME.includes("kriterien")
console.log("email.includes('@'):", email.includes("@"));
// Leerplätze wegschneiden - VARIABELNAME.trim()
console.log("eingabe.trim():", eingabe.trim());
// ---------------------------------------------------------------
// 4) Operatoren: arithmetisch, Vergleich, logisch
//
//
//---------------------------------------------------------------
/*
- +
- -
- *
- /
- %
- **
*/

console.log("8 + 4 =", 8 + 4);
console.log("8 - 4 =", 8 - 4);
console.log("8 * 4 =", 8 * 4);
console.log("8 / 4 =", 8 / 4);
console.log("9 % 2 =", 9 % 2);
console.log("2 ** 4 =", 2 ** 4);

// Typischer Unterschied: String + Zahl vs Zahl + Zahl.
console.log('"18" + 2 =', alterAlsText + 2);
console.log("18 + 2 =", alterAlsZahl + 2);

// Vergleichsoperatoren inkl. === vs ==

console.log("18 === '18' ->", 18 === "18");
console.log("18 == '18'  ->", 18 == "18");
console.log("punktestand >= 10 ->", punktestand >= 10);
console.log("punktestand !== 0 ->", punktestand !== 0);

// Logische Operatoren
const istVolljaehrig = alterAlsZahl >= 18;
const hatGenugPunkte = punktestand >= 10;
const darfTeilnehmen = istVolljaehrig && hatGenugPunkte;

console.log("istVolljaehrig && hatGenugPunkte ->", darfTeilnehmen);
console.log("istVolljaehrig || false ->", istVolljaehrig || false);
console.log("!istVolljaehrig ->", !istVolljaehrig);

// ---------------------------------------------------------------
// 5) Konsolenarbeit/Debugging: log, warn, error
// ---------------------------------------------------------------
console.info("Info: Demowerte wurden berechnet.");
console.warn("Warnung: Achte auf String + Number beim + Operator.");
console.error("Beispiel-Fehlerausgabe: So sieht ein markierter Fehler aus.");
