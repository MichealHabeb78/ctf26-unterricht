# Individuelle Learning Phase: Responsives Layout mit Box-Modell und Flexbox

## Dein Ziel 

Du erstellst eine kleine responsive Webseite im Mobile-First-Ansatz. Dabei setzt du das Box-Modell bewusst ein, baust ein einfaches Layout mit Flexbox auf und passt die Darstellung für verschiedene Bildschirmgrößen an.

## Das brauchst du 

- einen Code-Editor
- einen aktuellen Browser
- einen Projektordner mit:
  - `index.html`
  - `style.css`
- die Browser-Entwicklertools für unterschiedliche Bildschirmgrößen
- optional: 3–4 freie Beispielbilder oder Platzhalterbilder

## Zeitplanung 

- **10 Minuten:** Aufgabe 1
- **20 Minuten:** Aufgabe 2
- **25 Minuten:** Aufgabe 3
- **25 Minuten:** Aufgabe 4
- **20 Minuten:** Aufgabe 5
- **10 Minuten:** Ergebnisse prüfen und Reflexion
- **10 Minuten Puffer / Erweiterung**

## Basis-Aufgaben 

### Aufgabe 1: Projektgrundlage und Seitenstruktur  
**Ziel:** Du legst eine saubere HTML-Grundstruktur für eine kleine responsive Webseite an.  

**Arbeitsauftrag:**  
Erstelle eine einfache Webseite für ein realistisches Beispiel, z. B. eine Kursseite, ein Mini-Portfolio, eine Produktübersicht oder eine Eventseite.  
Baue in `index.html` mindestens diese Bereiche ein:

- `header` mit Seitentitel
- eine kurze Einleitung oder Hero-Bereich
- einen Navigationsbereich mit mindestens 3 Links
- einen Inhaltsbereich mit mindestens 3 Karten oder Boxen
- einen `footer`

Nutze sinnvolle HTML-Elemente wie `header`, `nav`, `main`, `section`, `article` und `footer`. Verknüpfe die CSS-Datei sauber mit dem HTML.  

**Erwartetes Ergebnis / Soll-Zustand:**  
Du hast eine lauffähige HTML-Seite mit klarer Struktur. Alle Inhalte sind im Browser sichtbar, auch wenn sie noch kaum gestaltet sind.

### Aufgabe 2: Box-Modell sichtbar machen  
**Ziel:** Du setzt Margin, Border, Padding und Content gezielt ein und erkennst ihren Einfluss auf das Layout.  

**Arbeitsauftrag:**  
Gestalte jetzt die Grundelemente deiner Seite in `style.css`.  
Bearbeite dabei mindestens diese Punkte:

- gib `body` eine gut lesbare Schrift und einen sinnvollen Standardabstand
- setze für Header, Navigation, Karten und Footer sichtbare Hintergründe oder Rahmen
- arbeite bewusst mit:
  - `margin`
  - `padding`
  - `border`
- gib den Karten oder Boxen eine feste innere Struktur, damit das Box-Modell deutlich erkennbar wird
- teste im Browser, wie sich Änderungen an Margin und Padding auf die Abstände auswirken

Dokumentiere direkt im CSS mit kurzen Kommentaren, wo du das Box-Modell besonders eingesetzt hast.  

**Erwartetes Ergebnis / Soll-Zustand:**  
Deine Seite hat klar erkennbare Abstände innen und außen. Die Unterschiede zwischen Inhalt, Innenabstand, Rahmen und Außenabstand sind im Layout sichtbar.

### Aufgabe 3: Mobile-First-Grundlayout erstellen  
**Ziel:** Du entwickelst zuerst ein gut nutzbares Layout für kleine Bildschirme.  

**Arbeitsauftrag:**  
Gestalte deine Seite zunächst für Smartphone-Breite. Arbeite ohne Media Queries als Ausgangspunkt.  
Achte dabei auf diese Anforderungen:

- alle Inhalte stehen untereinander in einer Spalte
- Texte sind gut lesbar
- Buttons oder Links sind gut anklickbar
- Bilder oder Boxen laufen nicht aus dem Bildschirm
- verwende sinnvolle Breiten wie `width: 100%`, `max-width` oder ähnliche einfache Mittel

Prüfe deine Seite in einer schmalen Ansicht, z. B. mit den Entwicklertools im Browser.  

**Erwartetes Ergebnis / Soll-Zustand:**  
Deine Seite funktioniert in einer schmalen Ansicht sauber. Nichts überlappt, nichts ragt seitlich aus dem Bildschirm, und die Inhalte sind gut lesbar.

### Aufgabe 4: Flexbox für Navigation und Inhaltsbereich einsetzen  
**Ziel:** Du baust mit Flexbox ein flexibles Layout und steuerst Ausrichtung sowie Anordnung von Elementen.  

**Arbeitsauftrag:**  
Setze Flexbox an mindestens zwei Stellen deiner Seite ein:

1. **Navigation**
   - ordne die Navigationslinks mit Flexbox an
   - entscheide für die mobile Ansicht, ob die Links untereinander oder mit Abstand angeordnet werden sollen

2. **Karten- oder Box-Bereich**
   - verwende Flexbox für den Bereich mit deinen 3 oder mehr Karten
   - arbeite mit Eigenschaften wie:
     - `display: flex`
     - `flex-direction`
     - `justify-content`
     - `align-items`
     - `gap`
     - optional `flex-wrap`

Sorge dafür, dass dein Layout in der mobilen Ansicht weiterhin sinnvoll bleibt.  

**Erwartetes Ergebnis / Soll-Zustand:**  
Mindestens zwei Bereiche deiner Seite werden mit Flexbox gesteuert. Die Anordnung der Elemente ist sichtbar flexibler und übersichtlicher als vorher.

### Aufgabe 5: Responsive Anpassung für größere Bildschirmgrößen  
**Ziel:** Du passt dein Mobile-First-Layout mit Media Queries für größere Displays an.  

**Arbeitsauftrag:**  
Erweitere deine Seite um mindestens einen Breakpoint für Tablet oder Desktop.  
Passe dabei mindestens diese Punkte an:

- Navigation anders anordnen als in der mobilen Ansicht
- Karten oder Boxen in mehreren Spalten anzeigen
- Abstände und Breiten für größere Bildschirme optimieren
- bei Bedarf die Ausrichtung einzelner Flexbox-Bereiche ändern

Arbeite nach dem Mobile-First-Prinzip: Die mobile Version bleibt die Grundlage, und du ergänzt nur das, was auf größeren Bildschirmen nötig ist.  
Teste deine Seite mindestens in drei Breiten, z. B. klein, mittel und groß.  

**Erwartetes Ergebnis / Soll-Zustand:**  
Deine Seite reagiert sichtbar auf verschiedene Bildschirmgrößen. Die mobile Ansicht bleibt funktional, und auf größeren Displays nutzt dein Layout den Platz sinnvoller aus.

## Erweiterungsaufgaben 

### Erweiterungsaufgabe 1: Zweiten Breakpoint ergänzen  
**Ziel:** Du verfeinerst dein responsives Verhalten für eine weitere Bildschirmgröße.  

**Arbeitsauftrag:**  
Ergänze einen zweiten Breakpoint.  
Überlege dir, wie sich dein Layout zwischen Smartphone, Tablet und Desktop sinnvoll unterscheiden soll.  
Passe mindestens zwei der folgenden Punkte zusätzlich an:

- Anzahl der Spalten im Kartenbereich
- Innen- und Außenabstände
- Schriftgrößen
- Breite des Hauptinhalts
- Anordnung von Navigation oder Hero-Bereich

**Erwartetes Ergebnis / Soll-Zustand:**  
Deine Seite zeigt auf mindestens drei Bildschirmgrößen klar unterscheidbare, aber konsistente Layouts.

### Erweiterungsaufgabe 2: Flexbox-Ausrichtung gezielt verbessern  
**Ziel:** Du nutzt Flexbox genauer, um Inhalte sauber auszurichten.  

**Arbeitsauftrag:**  
Wähle einen Bereich deiner Seite, der noch unruhig oder uneinheitlich wirkt, z. B. Karten mit unterschiedlich langem Text.  
Verbessere diesen Bereich mit Flexbox gezielt:

- gleiche Kartenhöhen oder gleichmäßige Verteilung
- Buttons oder Links am unteren Rand der Karten ausrichten
- Überschriften, Text und Aktionen in einer stabilen Struktur anordnen

**Erwartetes Ergebnis / Soll-Zustand:**  
Der gewählte Bereich wirkt geordneter. Die Ausrichtung ist konsistent, auch wenn Inhalte unterschiedlich lang sind.

### Erweiterungsaufgabe 3: Kleine Design-Optimierung für echte Nutzbarkeit  
**Ziel:** Du machst deine Seite alltagstauglicher und benutzerfreundlicher.  

**Arbeitsauftrag:**  
Ergänze mindestens drei praxisnahe Verbesserungen, zum Beispiel:

- Hover-Effekt für Links oder Buttons
- deutlich erkennbare aktive oder fokussierte Elemente
- `box-sizing: border-box` sinnvoll einsetzen
- Bilder mit einheitlicher Darstellung
- besser lesbare Zeilenlängen
- klarere optische Trennung von Bereichen

**Erwartetes Ergebnis / Soll-Zustand:**  
Deine Seite wirkt fertiger, nutzerfreundlicher und technisch sauberer.

## Wichtige Hinweise 

- Arbeite schrittweise und teste nach jeder größeren Änderung im Browser.
- Speichere HTML und CSS getrennt und übersichtlich.
- Nutze für die mobile Ansicht zuerst die Standardregeln und ergänze danach Media Queries für größere Breiten.
- Achte darauf, dass Inhalte nicht aus dem Viewport herausragen.
- Prüfe mit den Entwicklertools mindestens eine kleine, eine mittlere und eine große Bildschirmbreite.
- Schreibe kurze CSS-Kommentare an Stellen, an denen du das Box-Modell, Flexbox oder Breakpoints bewusst einsetzt.

## Reflexionsfragen 

- Wo hast du das Box-Modell am deutlichsten eingesetzt?
- Welche Unterschiede siehst du zwischen Margin und Padding in deinem Layout?
- Welche Vorteile hatte der Mobile-First-Ansatz für deinen Aufbau?
- An welcher Stelle hat dir Flexbox besonders geholfen?
- Welche Anpassung war für größere Bildschirme am wichtigsten?
- Was würdest du als Nächstes verbessern, wenn du noch 30 Minuten Zeit hättest?

---