# Individuelle Learning Phase: Eine einfache HTML-Seite mit CSS gestalten

## Dein Ziel

Du gestaltest eine kleine HTML-Seite zu einem realistischen Thema mit CSS. Dabei übst du den Aufbau von CSS-Regeln, die Einbindung von CSS in HTML, den Einsatz von Element-, Klassen- und ID-Selektoren, die Verwendung von Farben sowie die lesbare Gestaltung von Texten.

## Das brauchst du

- einen Code-Editor
- einen Browser
- einen Projektordner mit mindestens diesen Dateien:
  - `index.html`
  - `styles.css`

## Zeitplanung

- 10 Minuten: Projekt anlegen und Inhalte vorbereiten
- 15 Minuten: Basis-Aufgabe 1
- 15 Minuten: Basis-Aufgabe 2
- 20 Minuten: Basis-Aufgabe 3
- 25 Minuten: Basis-Aufgabe 4
- 20 Minuten: Basis-Aufgabe 5
- 15 Minuten: Erweiterungsaufgaben
- 10 Minuten: Kontrolle und Reflexion

## Basis-Aufgaben

### Aufgabe 1:

Projektseite vorbereiten **Ziel:** Du erstellst eine einfache HTML-Seite mit sinnvollen Inhalten, die du später mit CSS gestalten kannst.

**Arbeitsauftrag:** Erstelle in `index.html` eine kleine Informationsseite für ein fiktives Lernangebot, zum Beispiel „Web Basics kompakt“. Baue mindestens diese Inhalte ein:
- eine Hauptüberschrift
- einen kurzen Einführungstext
- eine Zwischenüberschrift „Das lernst du“
- eine Liste mit 3 bis 5 Punkten
- eine Zwischenüberschrift „Kursinfos“
- einen kurzen Absatz mit Datum, Ort oder Format
- einen hervorgehobenen Hinweis, zum Beispiel „Nur noch wenige Plätze“
- einen Kontaktbereich mit einer E-Mail-Adresse

Vergib bereits sinnvolle Klassen und genau eine ID, die du später gezielt stylen kannst.

**Erwartetes Ergebnis / Soll-Zustand:** Deine HTML-Seite ist vollständig im Browser sichtbar und enthält klar erkennbare Bereiche mit Überschriften, Absätzen, Liste und einem markierten Hinweis.

### Aufgabe 2:

Erste CSS-Regeln intern einbinden **Ziel:** Du übst den Aufbau von CSS-Regeln direkt in der HTML-Datei.

**Arbeitsauftrag:** Binde CSS zunächst intern über ein `<style>`-Element im `<head>` deiner HTML-Datei ein. Erstelle mehrere einfache CSS-Regeln und formatiere damit:
- die Hauptüberschrift
- alle Absätze
- die Liste
- den hervorgehobenen Hinweis

Achte darauf, dass jede Regel aus Selektor, Eigenschaft und Wert besteht. Nutze dabei mindestens:
- eine Schriftgröße
- eine Schriftart oder einen Schriftstil
- eine Textfarbe
- eine Hintergrundfarbe

**Erwartetes Ergebnis / Soll-Zustand:** Deine Seite zeigt erste sichtbare Formatierungen durch internes CSS. Du erkennst klar, welche HTML-Elemente durch welche CSS-Regeln verändert werden.

### Aufgabe 3:

CSS extern auslagern **Ziel:** Du bindest eine externe CSS-Datei ein und trennst Struktur und Gestaltung sauber voneinander.

**Arbeitsauftrag:** Erstelle die Datei `styles.css` und binde sie in `index.html` ein. Übertrage deine bisherigen CSS-Regeln aus dem internen `<style>`-Bereich in die externe Datei. Entferne anschließend das interne CSS vollständig.

Erweitere deine externe CSS-Datei um mindestens 3 weitere Regeln.

**Erwartetes Ergebnis / Soll-Zustand:** Die Formatierung funktioniert weiterhin, obwohl alle CSS-Regeln jetzt in `styles.css` stehen. Deine HTML-Datei enthält kein internes CSS mehr.

### Aufgabe 4:

Selektoren gezielt einsetzen **Ziel:** Du setzt Element-, Klassen- und ID-Selektoren bewusst ein.

**Arbeitsauftrag:** Ergänze und überarbeite deine CSS-Datei so, dass du alle drei Selektorarten einsetzt:
- Element-Selektor für allgemeine Formatierungen, zum Beispiel für `body`, `h1`, `p` oder `li`
- Klassen-Selektor für wiederverwendbare Gestaltung, zum Beispiel für Infotexte, Hinweise oder Kontaktbereich
- ID-Selektor für genau ein wichtiges Element, zum Beispiel den hervorgehobenen Hinweis

Nutze außerdem verschiedene Farbwerte:
- mindestens einen Farbnamen
- mindestens einen Hex-Wert
- mindestens einen RGB-Wert

**Erwartetes Ergebnis / Soll-Zustand:** Deine CSS-Datei enthält sichtbar verschiedene Selektortypen und mehrere Farbwert-Schreibweisen. Die wichtigsten Bereiche deiner Seite sind optisch unterscheidbar.

### Aufgabe 5:

Text lesbar und übersichtlich gestalten **Ziel:** Du verbesserst die Textdarstellung gezielt mit CSS.

**Arbeitsauftrag:** Optimiere die Lesbarkeit deiner Seite. Passe dazu mindestens diese Eigenschaften an:
- `font-size`
- `font-style` oder `font-weight`
- `line-height`

Überarbeite damit insbesondere:
- Fließtexte
- Überschriften
- Listeninhalte
- den Hinweistext

Achte darauf, dass sich Überschriften klar vom Fließtext abheben und längere Texte angenehmer lesbar werden.

**Erwartetes Ergebnis / Soll-Zustand:** Deine Seite wirkt strukturierter, ruhiger und besser lesbar. Überschriften, Absätze, Listen und Hinweistext sind typografisch sinnvoll gestaltet.

## Erweiterungsaufgaben

### Erweiterungsaufgabe 1: Zwei Hinweisarten gestalten

**Ziel:** Du nutzt Klassen, um ähnliche Elemente mit unterschiedlicher Bedeutung zu gestalten.

**Arbeitsauftrag:** Ergänze in deiner HTML-Datei zwei zusätzliche Hinweisboxen, zum Beispiel:
- „Anmeldung bis Freitag“
- „Laptop bitte mitbringen“

Vergib passende Klassen, etwa für einen neutralen Hinweis und einen wichtigen Hinweis. Style beide Boxen unterschiedlich mit Textfarbe, Hintergrundfarbe und Schriftgewicht.

**Erwartetes Ergebnis / Soll-Zustand:** Du hast mehrere Hinweisboxen mit klar unterscheidbarer Gestaltung, die über Klassen gesteuert werden.

### Erweiterungsaufgabe 2: Zweite Seite mit demselben CSS

**Ziel:** Du nutzt eine externe CSS-Datei mehrfach.

**Arbeitsauftrag:** Erstelle eine zweite HTML-Datei, zum Beispiel `kontakt.html` oder `kursplan.html`. Füge dort neue Inhalte ein, aber binde dieselbe `styles.css` ein. Verwende wieder ähnliche Elemente wie Überschriften, Absätze und Listen.

**Erwartetes Ergebnis / Soll-Zustand:** Auch die zweite Seite ist gestaltet, ohne dass du eine neue CSS-Datei anlegen musst. Du erkennst den Vorteil von externem CSS.

### Erweiterungsaufgabe 3: Design gezielt überarbeiten

**Ziel:** Du verfeinerst dein Erscheinungsbild durch konsistente Text- und Farbgestaltung.

**Arbeitsauftrag:** Überprüfe dein bisheriges Design und verbessere es nach diesen Punkten:
- einheitliche Farben für ähnliche Inhalte
- klare Hierarchie bei Überschriften
- gut lesbare Absatzgrößen
- angenehme Zeilenhöhe
- sichtbare Hervorhebung für wichtige Informationen

Passe deine CSS-Regeln entsprechend an, ohne die HTML-Struktur grundlegend zu verändern.

**Erwartetes Ergebnis / Soll-Zustand:** Deine Seite wirkt wie ein zusammenhängendes kleines Webprojekt mit durchgängiger Gestaltung.

## Wichtige Hinweise

- Arbeite schrittweise und teste nach jeder Änderung im Browser.
- Achte auf die korrekte Schreibweise von Selektoren, Eigenschaften und Werten.
- Vergib Klassen nur dann mehrfach, wenn du dieselbe Gestaltung wiederverwenden willst.
- Verwende eine ID nur für genau ein Element.
- Halte deine CSS-Datei übersichtlich und gruppiere ähnliche Regeln sinnvoll zusammen.

## Reflexionsfragen

- Woran erkennst du den Unterschied zwischen Element-, Klassen- und ID-Selektoren in deinem Code?
- Welche Vorteile hatte das Auslagern der CSS-Regeln in eine externe Datei?
- Welche Farbwerte hast du verwendet und warum?
- Welche Änderungen haben die Lesbarkeit deiner Texte am stärksten verbessert?
- Welche CSS-Regeln würdest du in einem nächsten Schritt noch ergänzen oder überarbeiten?

---