# Individuelle Learning Phase: Programmfluss mit Bedingungen und Schleifen



## Dein Ziel 

Du entwickelst Schritt für Schritt kleine Konsolenprogramme, mit denen du Bedingungen, Vergleichs- und logische Operatoren, verschachtelte if-else-Strukturen sowie for- und while-Schleifen sicher anwendest. Am Ende hast du ein kleines, zusammenhängendes Mini-System zur Bestellprüfung und Auswertung erstellt.



## Das brauchst du 

- Einen Rechner mit deiner Entwicklungsumgebung
- Eine Programmiersprache deiner Wahl oder die im Kurs verwendete Sprache
- Möglichkeit, Programme auszuführen und Eingaben zu testen
- Einen Editor für kurze Notizen zu Testergebnissen



## Zeitplanung 

- 10 Minuten: Aufgabe 1
- 15 Minuten: Aufgabe 2
- 20 Minuten: Aufgabe 3
- 25 Minuten: Aufgabe 4
- 25 Minuten: Aufgabe 5
- 25 Minuten: Erweiterungsaufgaben oder Nacharbeit, Tests und Reflexion



## Basis-Aufgaben 



### Aufgabe 1: 

Bestellwert prüfen **Ziel:** Du steuerst den Programmfluss mit einer einfachen if-else-Anweisung. 

**Arbeitsauftrag:** Erstelle ein Programm, das einen Bestellwert als Zahl entgegennimmt. Prüfe, ob der Bestellwert mindestens 50 beträgt.  
- Wenn ja, gib aus: „Versandkostenfrei“.  
- Wenn nein, gib aus: „Versandkosten fallen an“.  
Erweitere die Ausgabe zusätzlich um den eingegebenen Bestellwert. Teste dein Programm mit mindestens 3 unterschiedlichen Werten, zum Beispiel unter 50, genau 50 und über 50. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein lauffähiges Programm, das je nach Bestellwert genau eine passende Ausgabe erzeugt und sich bei den Testwerten korrekt verhält. 



### Aufgabe 2: 

Rabatt mit Vergleichs- und logischen Operatoren **Ziel:** Du kombinierst mehrere Bedingungen sinnvoll. 

**Arbeitsauftrag:** Erweitere dein Programm zu einer Rabattprüfung. Verwende folgende Eingaben:  
- Bestellwert  
- Kundentyp (`standard` oder `premium`)  

Setze folgende Regeln um:  
- 10 % Rabatt, wenn der Bestellwert mindestens 100 ist  
- oder 5 % Rabatt, wenn der Kundentyp `premium` ist und der Bestellwert mindestens 50 ist  
- sonst kein Rabatt  

Gib am Ende aus:  
- Bestellwert  
- Kundentyp  
- ob Rabatt gewährt wird  
- welche Rabattstufe gilt  

Nutze dabei Vergleichsoperatoren und mindestens einen logischen Operator. Teste mehrere Kombinationen. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein Programm, das unterschiedliche Eingaben korrekt auswertet und die Rabattentscheidung nachvollziehbar ausgibt. 



### Aufgabe 3: 

Bestellung freigeben oder blockieren **Ziel:** Du setzt eine einfache Verschachtelung von Bedingungen um. 

**Arbeitsauftrag:** Erstelle ein neues Programm oder erweitere dein bisheriges Programm um eine Freigabeprüfung für Bestellungen. Verwende folgende Eingaben:  
- Bestellwert  
- Lagerbestand des Artikels  
- Zahlungsstatus (`bezahlt` oder `offen`)  

Setze diese Logik um:  
- Wenn Lagerbestand größer als 0 ist, prüfe weiter  
  - Wenn Zahlungsstatus `bezahlt` ist, gib aus: „Bestellung freigegeben“  
  - Sonst gib aus: „Bestellung blockiert: Zahlung offen“  
- Wenn Lagerbestand 0 oder kleiner ist, gib aus: „Bestellung blockiert: nicht auf Lager“  

Erweitere das Programm zusätzlich um eine zweite Ausgabe:  
- Wenn der Bestellwert über 200 liegt, soll eine Meldung erscheinen: „Manuelle Prüfung empfohlen“  

Achte darauf, dass die Hauptentscheidung über die verschachtelte Bedingung läuft. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein Programm mit klarer verschachtelter Entscheidungslogik, das Bestellungen je nach Bestand und Zahlung korrekt freigibt oder blockiert. 



### Aufgabe 4: 

Mehrere Bestellungen mit einer for-Schleife auswerten **Ziel:** Du nutzt eine for-Schleife für wiederholte Prüfungen. 

**Arbeitsauftrag:** Simuliere die Prüfung von 5 Bestellungen.  
Für jede Bestellung gibst du nacheinander ein:  
- Bestellwert  
- Lagerbestand  
- Zahlungsstatus  

Verwende eine for-Schleife, damit dieselbe Prüfung 5-mal ausgeführt wird. Für jede Bestellung soll eine kurze Statusmeldung erscheinen, zum Beispiel:  
- „freigegeben“  
- „blockiert: Zahlung offen“  
- „blockiert: nicht auf Lager“  

Zähle zusätzlich mit:  
- wie viele Bestellungen freigegeben wurden  
- wie viele blockiert wurden  

Gib am Ende der Schleife eine Zusammenfassung aus. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein Programm, das 5 Bestellungen hintereinander verarbeitet und am Ende eine korrekte Gesamtübersicht anzeigt. 



### Aufgabe 5: 

Eingabemenü mit while-Schleife **Ziel:** Du steuerst Wiederholungen mit einer while-Schleife. 

**Arbeitsauftrag:** Erstelle ein einfaches Konsolenmenü mit diesen Optionen:  
1. Neue Bestellung prüfen  
2. Tagesstatistik anzeigen  
3. Programm beenden  

Verwende eine while-Schleife, damit das Menü so lange angezeigt wird, bis du „3“ auswählst.  
Wenn du „1“ auswählst, soll genau eine Bestellung geprüft werden. Nutze dafür dieselbe Logik wie in den vorherigen Aufgaben.  
Wenn du „2“ auswählst, soll die bisherige Anzahl an freigegebenen und blockierten Bestellungen angezeigt werden.  
Wenn du „3“ auswählst, endet das Programm mit einer Abschlussmeldung.  
Wenn eine andere Eingabe erfolgt, soll eine verständliche Fehlermeldung erscheinen und das Menü erneut angezeigt werden. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein lauffähiges, wiederholbares Menüprogramm, das Eingaben verarbeitet, Statistiken speichert und sich erst bei Auswahl von „3“ beendet. 



## Erweiterungsaufgaben 



### Erweiterungsaufgabe 1: Robuste Eingabeprüfung 

**Ziel:** Du machst dein Programm alltagstauglicher und vermeidest fehlerhafte Eingaben. 

**Arbeitsauftrag:** Ergänze dein Menüprogramm so, dass ungültige Eingaben abgefangen werden. Beispiele:  
- negativer Bestellwert  
- ungültiger Zahlungsstatus  
- leerer Kundentyp  
- Menüauswahl außerhalb von 1 bis 3  

Sorge dafür, dass in solchen Fällen eine verständliche Meldung erscheint und die Eingabe erneut möglich ist. 

**Erwartetes Ergebnis / Soll-Zustand:** Dein Programm reagiert stabil auf typische Fehleingaben und bricht nicht unkontrolliert ab. 



### Erweiterungsaufgabe 2: Rabatt und Freigabe kombinieren 

**Ziel:** Du verbindest mehrere bisher getrennte Programmteile zu einer vollständigen Prüfung. 

**Arbeitsauftrag:** Integriere die Rabattlogik aus Aufgabe 2 in die Bestellprüfung aus Aufgabe 5. Wenn eine Bestellung freigegeben wird, soll zusätzlich angezeigt werden:  
- ob Rabatt gewährt wird  
- welche Rabattstufe gilt  
- welcher Endbetrag nach Rabatt übrig bleibt  

Achte darauf, dass die Rabattberechnung nur sinnvoll ausgegeben wird, wenn die Bestellung überhaupt freigegeben oder zumindest vollständig geprüft wurde. 

**Erwartetes Ergebnis / Soll-Zustand:** Ein zusammenhängendes Programm, das Freigabe, Rabatt und Ausgabe des Endbetrags nachvollziehbar kombiniert. 



### Erweiterungsaufgabe 3: Wochenübersicht erstellen 

**Ziel:** Du nutzt Schleifen für eine einfache Auswertung über mehrere Durchläufe. 

**Arbeitsauftrag:** Simuliere 7 Tage. Für jeden Tag gibst du an, wie viele Bestellungen freigegeben und wie viele blockiert wurden. Verwende dafür eine Schleife.  
Erstelle am Ende eine Wochenübersicht mit:  
- Gesamtzahl freigegebener Bestellungen  
- Gesamtzahl blockierter Bestellungen  
- Hinweis, ob die Woche eher erfolgreich war  
  - erfolgreich, wenn mehr freigegeben als blockiert  
  - kritisch, wenn gleich viele oder mehr blockierte als freigegebene Bestellungen vorliegen  

**Erwartetes Ergebnis / Soll-Zustand:** Eine einfache, aber vollständige Auswertung über mehrere Tage mit klarer Schlussbewertung. 



## Wichtige Hinweise 

- Arbeite jede Aufgabe ausführbar und testbar ab, bevor du zur nächsten wechselst.
- Teste jede Bedingung mit mehreren Eingaben, besonders Grenzwerte wie 0, 50, 100 und 200.
- Achte darauf, dass jede Ausgabe verständlich formuliert ist.
- Verwende sprechende Variablennamen.
- Wenn etwas nicht funktioniert, vereinfache den letzten Schritt und teste erneut.
- Speichere funktionierende Zwischenstände, bevor du größere Erweiterungen einbaust.



## Reflexionsfragen 

- An welcher Stelle hast du einfache Bedingungen eingesetzt, und wo war eine Verschachtelung sinnvoller?
- Welche Vergleichs- und logischen Operatoren hast du verwendet?
- Wann war die for-Schleife passender als die while-Schleife?
- Welche Eingaben waren besonders wichtig zum Testen?
- Wo war dein Programm noch fehleranfällig, bevor du Eingabeprüfungen ergänzt hast?
- Was würdest du als nächsten sinnvollen Ausbauschritt umsetzen?



---