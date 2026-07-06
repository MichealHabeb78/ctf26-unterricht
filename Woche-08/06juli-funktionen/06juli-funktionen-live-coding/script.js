// Live-Coding 06juli: Funktionen, Arrow Functions und Scope
// Diese Datei enthält nur Kommentare als Schreibvorlage fuer den Unterricht.
// Trage den Code waehrend der Lektion Schritt fuer Schritt ein.

// Start der Live-Coding-Session

// Abschnitt 1: Funktionen definieren und aufrufen
//  - Dieser Art der Definition wird als "Function Declaration" bezeichnet.
/*
// Donnerstag
kaffeeMachen();

function greet() {
  console.log("Hallo!");
}

// Aufrufen
greet();

// Funktion zuerst aufrufen bevor man es definiert

addiere();

function addiere() {
  console.log(2 + 5);
}

// Abschnitt 2: Parameter und Argumente

// Manuel

// Montag
// console.log("1) Wasser Kochen");
// console.log("2) Wasser in Kafee eingießen");

// Dienstag
// console.log("1) Wasser Kochen");
// console.log("2) Wasser in Kafee eingießen");

// Funktion

function kaffeeMachen() {
  console.log("kaffee mit Funktion erstellen");
  console.log("1) Wasser Kochen");
  console.log("2) Wasser in Kafee eingießen");
}

// Mitwoch
// kaffeeMachen();

// Donnerstag
// kaffeeMachen();

// Mit 1 Parameter
function kaffeeKochen(padTyp) {
  console.log("kaffee mit Funktion erstellen");
  console.log("1) Wasser Kochen");
  //console.log(`${padTyp} Kaffee ausgeben`);
  console.log(padTyp + " Kaffee ausgeben");
}

// Funktion mit Argumente aufrufen
// Montag = Cappuccino Tag
kaffeeKochen("Cappuccino");

// Dinestage = Klassic Kaffee

kaffeeKochen("Klassic");

*/

// Abschnitt 3: Rueckgabewerte mit return
function additionOhneReturn(zahl1, zahl2) {
  console.log(zahl1 + zahl2);
}

// additionOhneReturn(40, 12);

// additionOhneReturn(30, 60);

// Mit Return-Schlüssewort
function additionMitReturn(num1, num2) {
  return num1 + num2;
}

let ergebnis = additionMitReturn(2, 8);

// console.log(ergebnis);
// console.log(`Das ergebnis ist ${ergebnis}`);

// Abschnitt 4: Direkter Code vs wiederverwendbarer Code
// Produkte mit 100
let preis1 = 100;
let steuer1 = preis1 * 0.19;
let endpreis1 = preis1 + steuer1;
//console.log(endpreis1);

// Mit 200
let preis2 = 200;
let steuer2 = preis2 * 0.19;
let endpreis2 = preis2 + steuer2;
//console.log(endpreis2);

//
function berechnePreisMitSteuer(preisPlatzhalter) {
  let steuer = preisPlatzhalter * 0.19;
  return preisPlatzhalter + steuer;
}

let preis300 = berechnePreisMitSteuer(300);
let preis400 = berechnePreisMitSteuer(400);

//console.log(preis300);
console.log(preis400);

// Abschnitt 5: Arrow Functions
const arrowBerechnePreis = (platzhalter) => {
  let steuer = platzhalter * 0.19;
  return platzhalter + steuer;
};

let arrowPreis = arrowBerechnePreis(500);

console.log(arrowPreis);

//
const arrowAddition = (num1, num2) => {
  return num1 + num2;
};

// One-liner (Einzeiler) code
const arrowAddition2 = (num1, num2) => num1 + num2;

//
let sum1 = arrowAddition(2, 2);
let sum2 = arrowAddition2(4, 4);

console.log(sum1, sum2);

// Abschnitt 6: Scope (global, block)

// Global-Scope
let firstName = "Aretas";
{
  // Block-Scope (Local Scope)
  let spitzeName = "Soooooo";
}

console.log(firstName);

// Code mit Scopes
if (firstName === "Aretas") {
  let message = "Er heißt ";
  console.log(message + firstName);
}

//
