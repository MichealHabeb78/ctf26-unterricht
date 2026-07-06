# Individuelle Learning Phase: Funktionen, Arrow Functions und Scope in JavaScript



## Dein Ziel 

Du definierst und verwendest eigene Funktionen in JavaScript, übergibst Parameter, arbeitest mit Rückgabewerten und erkennst den Unterschied zwischen wiederverwendbarem Code und direkt geschriebenem Code. Außerdem setzt du einfache Arrow Functions ein und prüfst, wie sich globaler und lokaler Scope mit `let` und `const` auf deine Variablen auswirken.



## Das brauchst du 

- Einen Rechner mit Browser und Developer Tools oder eine JavaScript-Umgebung wie Node.js
- Einen Editor, zum Beispiel VS Code
- Eine Datei `index.html` mit eingebundenem JavaScript oder eine Datei `script.js`
- Die Konsole zum Testen deiner Ergebnisse
- Optional: Papier oder Notizen für kurze Skizzen



## Zeitplanung 

- 10 Min: Arbeitsumgebung vorbereiten und Datei anlegen
- 20 Min: Basis-Aufgabe 1
- 20 Min: Basis-Aufgabe 2
- 20 Min: Basis-Aufgabe 3
- 15 Min: Basis-Aufgabe 4
- 20 Min: Basis-Aufgabe 5
- 15 Min: Erweiterungsaufgaben und Reflexion



## Basis-Aufgaben 



### Aufgabe 1: 

Erste eigene Funktionen schreiben und ausführen **Ziel:** Du definierst klassische JavaScript-Funktionen und rufst sie gezielt auf. 

**Arbeitsauftrag:**  
Lege eine Datei `script.js` an und erstelle darin mindestens drei klassische Funktionen mit `function`:

1. Eine Funktion ohne Parameter, die einen festen Begrüßungstext in der Konsole ausgibt.
2. Eine Funktion ohne Parameter, die die aktuelle Lernphase mit einem Text beschreibt.
3. Eine Funktion ohne Parameter, die eine Trennlinie oder einen Abschnittstitel in der Konsole ausgibt.

Rufe alle drei Funktionen mehrfach in sinnvoller Reihenfolge auf. Nutze dabei die Konsole, um eine kleine, lesbare Ausgabe zu erzeugen.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast mehrere korrekt definierte Funktionen, die ohne Fehler aufgerufen werden. In der Konsole erscheint eine strukturierte Ausgabe, die zeigt, dass du Funktionen mehrfach verwenden kannst.



### Aufgabe 2: 

Parameter und Rückgabewerte nutzen **Ziel:** Du übergibst Werte an Funktionen und arbeitest mit Rückgabewerten weiter. 

**Arbeitsauftrag:**  
Erstelle nacheinander diese Funktionen:

1. Eine Funktion `begruessung(name)`, die einen Text mit dem übergebenen Namen erzeugt.
2. Eine Funktion `addiere(a, b)`, die die Summe zurückgibt.
3. Eine Funktion `berechneJahrGeburt(alter, aktuellesJahr)`, die ein berechnetes Ergebnis zurückgibt.

Teste jede Funktion mit mehreren unterschiedlichen Werten.  
Speichere Rückgabewerte in Variablen und gib diese anschließend in der Konsole aus.  
Achte darauf, dass du nicht nur direkt aus der Funktion heraus ausgibst, sondern bei mindestens zwei Funktionen mit `return` arbeitest.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast Funktionen mit Parametern erstellt, sinnvoll aufgerufen und Rückgabewerte weiterverarbeitet. Deine Konsole zeigt nachvollziehbare Ergebnisse für verschiedene Eingaben.



### Aufgabe 3: 

Direkten Code in wiederverwendbare Funktionen umwandeln **Ziel:** Du erkennst doppelten Code und ersetzt ihn durch wiederverwendbare Funktionen. 

**Arbeitsauftrag:**  
Erstelle zuerst bewusst direkten Code ohne Funktion, zum Beispiel für drei Produkte:

- Produktname
- Preis
- Menge
- Gesamtsumme je Produkt

Schreibe diese drei Berechnungen zunächst einzeln untereinander in deinen Code.  
Danach refaktorierst du den Code:

1. Erstelle eine Funktion `berechneGesamtpreis(preis, menge)`.
2. Erstelle eine Funktion `zeigeProduktInfo(name, preis, menge)`, die eine lesbare Ausgabe erzeugt.
3. Nutze die Funktionen für mindestens drei verschiedene Produkte.

Vergleiche deinen ursprünglichen direkten Code mit der Version mit Funktionen. Lasse beide Versionen kurz im Code stehen und markiere sie mit Kommentaren.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast ein Beispiel, in dem du wiederholten Code durch Funktionen ersetzt hast. Deine Funktionslösung ist kürzer, übersichtlicher und für mehrere Datensätze nutzbar.



### Aufgabe 4: 

Arrow Functions einsetzen **Ziel:** Du schreibst einfache Arrow Functions und erkennst die grundlegende Syntax im Vergleich zu klassischen Funktionen. 

**Arbeitsauftrag:**  
Nimm drei Funktionen aus den vorherigen Aufgaben und schreibe sie zusätzlich als Arrow Function um. Verwende dabei:

1. Eine Arrow Function mit zwei Parametern
2. Eine Arrow Function mit genau einem Parameter
3. Eine sehr kurze Arrow Function mit direkter Rückgabe in einer Zeile

Teste jede Variante in der Konsole.  
Notiere im Code als Kommentar in einem kurzen Satz, worin sich die Schreibweise von klassischer Funktion und Arrow Function sichtbar unterscheidet.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast mehrere funktionierende Arrow Functions erstellt und erfolgreich ausgeführt. Im Code ist klar erkennbar, welche Version klassisch und welche als Arrow Function geschrieben wurde.



### Aufgabe 5: 

Globaler und lokaler Scope mit `let` und `const` prüfen **Ziel:** Du untersuchst, welche Variablen wo sichtbar sind, und nutzt `let` und `const` passend. 

**Arbeitsauftrag:**  
Erstelle ein kurzes Skript mit diesen Bestandteilen:

1. Eine globale Konstante, zum Beispiel für den Namen eines Shops oder einer App
2. Eine Funktion, in der du mit `let` eine lokale Variable anlegst
3. Eine zweite Funktion, die ebenfalls eine lokale Variable mit gleichem Namen verwendet
4. Einen Test, bei dem du versuchst, außerhalb der Funktion auf die lokale Variable zuzugreifen
5. Einen weiteren Test mit einem Block `{ ... }`, in dem du `let` oder `const` verwendest

Dokumentiere deine Beobachtungen direkt im Code mit kurzen Kommentaren, zum Beispiel:
- sichtbar
- nicht sichtbar
- nur innerhalb des Blocks nutzbar

Ändere mindestens einmal bewusst eine `const`-Variable, um zu prüfen, was passiert. Entferne den problematischen Code danach wieder oder kommentiere ihn aus.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast ein funktionierendes Beispiel für globalen und lokalen Scope erstellt. Im Code ist nachvollziehbar dokumentiert, welche Variablen wo gültig sind und warum `let` und `const` die Sichtbarkeit beeinflussen.



## Erweiterungsaufgaben 



### Erweiterungsaufgabe 1: Mini-Rechner mit mehreren Funktionen 

**Ziel:** Du kombinierst mehrere Funktionen zu einer kleinen, zusammenhängenden Anwendung. 

**Arbeitsauftrag:**  
Erstelle einen Mini-Rechner mit diesen Funktionen:

- `addiere(a, b)`
- `subtrahiere(a, b)`
- `multipliziere(a, b)`
- `dividiere(a, b)`

Erstelle zusätzlich eine Funktion `zeigeRechnung(zahl1, zahl2)`, die alle Ergebnisse übersichtlich in der Konsole ausgibt.  
Schreibe mindestens eine der Rechenfunktionen als Arrow Function.  
Achte bei der Division auf einen sinnvollen Umgang mit dem Wert `0` als zweitem Parameter.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast mehrere Rechenfunktionen sauber getrennt aufgebaut und eine zentrale Funktion, die alle Ergebnisse zusammenfasst.



### Erweiterungsaufgabe 2: Funktionssammlung für ein Bestellformular 

**Ziel:** Du nutzt Funktionen und Scope für ein realistisches Anwendungsszenario. 

**Arbeitsauftrag:**  
Erstelle ein kleines Skript für eine Bestellung. Verwende dafür:

1. Eine globale Konstante für den Shop-Namen
2. Eine Funktion `berechneZwischensumme(preis, menge)`
3. Eine Funktion `berechneMitRabatt(summe, rabattProzent)`
4. Eine Funktion `erstelleBestelltext(name, produkt, endpreis)`

Nutze die Funktionen für mindestens zwei Bestellungen.  
Achte darauf, dass lokale Variablen nur innerhalb der passenden Funktion verwendet werden.

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast einen kleinen, realistischen Ablauf mit mehreren Funktionen aufgebaut. Die Ausgabe in der Konsole zeigt je Bestellung einen verständlichen Text mit berechneten Werten.



### Erweiterungsaufgabe 3: Eigene Funktionsbibliothek aufräumen und erweitern 

**Ziel:** Du strukturierst deinen bisherigen Code besser und verbesserst die Wiederverwendbarkeit. 

**Arbeitsauftrag:**  
Ordne deinen bisherigen Code neu:

- Fasse zusammengehörige Funktionen in Abschnitte mit Kommentaren
- Benenne Funktionen und Parameter eindeutig
- Entferne doppelten oder nicht mehr benötigten Code
- Ergänze mindestens zwei weitere kleine Hilfsfunktionen, die zu deinen bisherigen Aufgaben passen

Beispiele:
- Text formatieren
- Prozent berechnen
- Preis mit Steuer berechnen
- Namen in Großbuchstaben ausgeben

Teste alle Funktionen am Ende gesammelt.

**Erwartetes Ergebnis / Soll-Zustand:**  
Dein Code ist übersichtlich gegliedert, lesbar benannt und enthält mehrere wiederverwendbare Funktionen, die du gezielt testen kannst.



## Wichtige Hinweise 

- Arbeite schrittweise und teste nach jeder kleinen Änderung.
- Nutze `console.log()` konsequent, um Zwischenergebnisse sichtbar zu machen.
- Achte darauf, ob eine Funktion etwas ausgibt oder etwas zurückgibt.
- Verwende für neue Werte bevorzugt `const`, wenn sich der Wert nicht ändern soll.
- Verwende `let`, wenn du einen Wert später bewusst neu setzen willst.
- Wenn ein Fehler auftritt, lies die Fehlermeldung vollständig und prüfe zuerst Namen, Klammern und Schreibweise.
- Benenne Funktionen so, dass ihr Zweck sofort erkennbar ist.



## Reflexionsfragen 

- Welche deiner Funktionen konntest du mehrfach verwenden, ohne den Code zu kopieren?
- Wo war der Unterschied zwischen einer Ausgabe mit `console.log()` und einem Rückgabewert mit `return` für dich besonders deutlich?
- Welche klassische Funktion konntest du problemlos in eine Arrow Function umwandeln?
- An welcher Stelle hast du gemerkt, dass eine Variable nur lokal sichtbar ist?
- Wann war `const` sinnvoller als `let`?
- Wie würdest du deinen Code weiter verbessern, damit er noch leichter wiederverwendbar ist?



---