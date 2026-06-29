###### Themen

Layout mit Box-Modell und Flexbox

- Das Box-Modell mit Margin, Border, Padding und Content verstehen
- Einfache Layouts mit Flexbox aufbauen
- Ausrichtung und Anordnung von Elementen mit Flexbox steuern

<br><br><br>

# 📦 Layout mit Box-Modell und Flexbox

Wenn du Websites gestalten willst, musst du verstehen, wie der Browser Elemente als Kästen behandelt. Fast alles in HTML ist im Layout ein Rechteck. Dieses Grundprinzip nennt man **Box-Modell**. Darauf baut sehr viel CSS-Verständnis auf. Und wenn du mehrere solcher Boxen flexibel nebeneinander oder untereinander anordnen willst, kommt **Flexbox** ins Spiel ([The box model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model), [Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)).

Das Box-Modell erklärt, _wie groß_ ein Element ist und _woraus_ diese Größe besteht. Flexbox erklärt, _wie mehrere Elemente zueinander angeordnet werden_.

<br><br><br>

## 🧱 Das Box-Modell mit Margin, Border, Padding und Content verstehen

Jedes Element besteht im CSS-Layout im Wesentlichen aus vier Schichten:

1. **Content** – der eigentliche Inhalt
2. **Padding** – Innenabstand
3. **Border** – Rahmen
4. **Margin** – Außenabstand

Du kannst dir das wie verschachtelte Bereiche vorstellen:

```text
Margin
└── Border
    └── Padding
        └── Content
```

Oder in einer Tabelle:

| Bereich | Bedeutung                        | Typische Frage                                        |
| ------- | -------------------------------- | ----------------------------------------------------- |
| Content | Der eigentliche Inhalt           | Wie groß ist Text, Bild oder Inhalt?                  |
| Padding | Abstand zwischen Inhalt und Rand | Wie viel Luft soll innen sein?                        |
| Border  | Sichtbarer Rahmen                | Soll das Element begrenzt werden?                     |
| Margin  | Abstand nach außen               | Wie weit soll es von anderen Elementen entfernt sein? |

Schauen wir uns das einzeln an.

<br><br><br>

### 📄 Content

Der Content-Bereich ist das, was das Element inhaltlich ausmacht: Text, Bild, Formularfeld oder andere eingebettete Inhalte. Wenn du `width` und `height` setzt, beziehen sich diese Werte im Standard-Box-Modell zunächst auf den Content-Bereich ([The box model](https://developer.mozilla.org/en-US/docs/Learn/CSS/Building_blocks/The_box_model)).

Beispiel:

```css
.box {
  width: 200px;
  height: 100px;
}
```

Das heißt erst einmal: Der eigentliche Inhalt ist 200px breit und 100px hoch. Padding und Border kommen danach noch dazu.

<br><br><br>

### 🧸 Padding

`padding` ist der Innenabstand zwischen Inhalt und Rahmen. Es sorgt dafür, dass Text oder andere Inhalte nicht direkt am Rand kleben.

```css
.box {
  padding: 20px;
}
```

Wenn eine Box einen farbigen Hintergrund hat, dann reicht dieser Hintergrund in der Regel auch über das Padding. Das ist wichtig zu verstehen: Padding ist „innen“, nicht „außen“.

Typischer Einsatz: Buttons, Karten, Boxen mit Text, Eingabefelder. Fast alles wirkt besser lesbar, wenn genug Padding vorhanden ist.

Beispiel:

```css
button {
  padding: 0.75rem 1.25rem;
}
```

Hier sorgt Padding dafür, dass der Button nicht wie eine enge, gequetschte Textzeile aussieht.

<br><br><br>

### 🖼️ Border

`border` ist der Rahmen um Padding und Content.

```css
.box {
  border: 2px solid black;
}
```

Ein Border kann Breite, Stil und Farbe haben. Zum Beispiel:

- `1px solid #ccc`
- `3px dashed red`
- `4px dotted blue`

Border ist nicht nur Dekoration. Er hilft oft auch beim Debuggen. Wenn du ein Layout nicht verstehst, kannst du testweise Rahmen setzen, um die wirklichen Größen und Abstände sichtbar zu machen.

```css
* {
  outline: 1px solid red;
}
```

Das ist kein klassischer Border, aber ein nützlicher Trick beim Untersuchen von Layouts.

<br><br><br>

### ↔️ Margin

`margin` ist der Außenabstand eines Elements. Er bestimmt, wie viel Abstand zu anderen Elementen außen herum bleibt.

```css
.box {
  margin: 20px;
}
```

Wichtig ist der Unterschied:

- `padding` schafft Abstand **innerhalb** der Box
- `margin` schafft Abstand **außerhalb** der Box

Wenn zwei Absätze untereinander mehr Luft brauchen, gibst du meistens `margin-bottom`. Wenn Text innerhalb einer Karte mehr Luft zum Rand braucht, gibst du `padding`.

Ein klassisches Beispiel:

```css
.card {
  padding: 1rem;
  border: 1px solid #ddd;
  margin-bottom: 1rem;
}
```

Hier hat die Karte innen Luft durch Padding und nach unten Abstand zur nächsten Karte durch Margin.

<br><br><br>

### 🧮 Wie die tatsächliche Größe eines Elements entsteht

Das Standardmodell in CSS ist: Die gesetzte `width` beschreibt nur den Content. Padding und Border werden zusätzlich dazu gerechnet. Das kann überraschend sein ([box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing)).

Beispiel:

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
}
```

Dann ist die tatsächliche Gesamtbreite nicht 200px, sondern:

- 200px Content
- 40px Padding links + rechts
- 10px Border links + rechts

Also insgesamt **250px**.

Genau deshalb verwenden sehr viele Entwickler diese Regel:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

Mit `border-box` gilt: `width` und `height` schließen Padding und Border bereits mit ein. Das macht Größenberechnung meistens deutlich angenehmer ([box-sizing](https://developer.mozilla.org/en-US/docs/Web/CSS/box-sizing)).

Dann bedeutet:

```css
.box {
  width: 200px;
  padding: 20px;
  border: 5px solid black;
  box-sizing: border-box;
}
```

Jetzt bleibt die Gesamtbreite **200px**. Der Content-Bereich wird entsprechend etwas kleiner.

Das ist in der Praxis ein riesiger Vorteil, gerade bei responsiven Layouts.

<br><br><br>

## ↔️ Einfache Layouts mit Flexbox aufbauen

**Flexbox** ist ein CSS-Layout-Modell, mit dem du Elemente in einer Dimension sehr gut anordnen kannst: entweder in einer Zeile oder in einer Spalte. Es ist ideal für Navigationen, Kartenreihen, Toolbars, Button-Gruppen, einfache Seitenbereiche und viele responsive Layouts ([Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Flexbox)).

Der Grundgedanke ist einfach:

- Ein Element wird zum **Flex-Container**
- Seine direkten Kinder werden zu **Flex-Items**

Beispiel:

```html
<div class="container">
  <div>Box 1</div>
  <div>Box 2</div>
  <div>Box 3</div>
</div>
```

```css
.container {
  display: flex;
}
```

Sobald `display: flex` gesetzt ist, stehen die Kinder standardmäßig in einer Reihe nebeneinander.

### Hauptachse und Querachse

Flexbox arbeitet mit zwei Achsen:

- **Hauptachse** (_main axis_)
- **Querachse** (_cross axis_)

Wenn `flex-direction: row` aktiv ist, dann:

- Hauptachse = horizontal
- Querachse = vertikal

Wenn `flex-direction: column` aktiv ist, dann:

- Hauptachse = vertikal
- Querachse = horizontal

Das ist wichtig, weil sich viele Eigenschaften auf diese Achsen beziehen.

### Ein einfaches Layout mit Flexbox

```css
.container {
  display: flex;
  gap: 1rem;
}
```

Damit stehen die Kinder nebeneinander und haben einen Abstand von `1rem`.

Ein realistisches Beispiel für zwei Spalten:

```html
<div class="page">
  <main class="content">Inhalt</main>
  <aside class="sidebar">Sidebar</aside>
</div>
```

```css
.page {
  display: flex;
  gap: 1.5rem;
}

.content {
  flex: 2;
}

.sidebar {
  flex: 1;
}
```

`flex: 2` und `flex: 1` bedeuten hier vereinfacht: Der Inhalt bekommt doppelt so viel flexiblen Platz wie die Sidebar.

### Flexbox und Responsivität

Flexbox ist besonders stark, wenn sich ein Layout bei wenig Platz umbrechen soll. Dafür gibt es `flex-wrap`.

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 250px;
}
```

Das heißt grob:

- `flex-grow: 1`
- `flex-shrink: 1`
- `flex-basis: 250px`

Die Karten versuchen also ungefähr 250px breit zu sein, dürfen aber wachsen und schrumpfen. Wenn nicht genug Platz da ist, brechen sie in die nächste Zeile um. Das ist für responsive Kartenlayouts extrem nützlich.

Ein einfaches Beispiel für Karten:

```html
<section class="cards">
  <article class="card">Karte 1</article>
  <article class="card">Karte 2</article>
  <article class="card">Karte 3</article>
</section>
```

```css
.cards {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}

.card {
  flex: 1 1 18rem;
  padding: 1rem;
  border: 1px solid #ccc;
}
```

Je nach verfügbarer Breite stehen hier ein, zwei oder mehrere Karten nebeneinander. Ohne komplizierte Berechnungen.

<br><br><br>

## 🎯 Ausrichtung und Anordnung von Elementen mit Flexbox steuern

Flexbox wird erst richtig mächtig, wenn du gezielt steuerst, **wo** Elemente sitzen und **wie** sie verteilt werden.

Die wichtigsten Eigenschaften sind diese:

| Eigenschaft       | Wirkung                                  |
| ----------------- | ---------------------------------------- |
| `flex-direction`  | Richtung der Items: Zeile oder Spalte    |
| `justify-content` | Verteilung entlang der Hauptachse        |
| `align-items`     | Ausrichtung entlang der Querachse        |
| `align-self`      | Einzelne Ausrichtung eines Items         |
| `flex-wrap`       | Umbruch in neue Zeilen/Spalten           |
| `gap`             | Abstand zwischen Items                   |
| `order`           | Visuelle Reihenfolge eines Items         |
| `flex`            | Wachstums-, Schrumpf- und Basisverhalten |

Schauen wir uns das verständlich an.

<br><br><br>

### 🧭 `flex-direction`: In welche Richtung läuft das Layout?

```css
.container {
  display: flex;
  flex-direction: row;
}
```

`row` bedeutet: Die Elemente stehen horizontal nebeneinander.

```css
.container {
  display: flex;
  flex-direction: column;
}
```

`column` bedeutet: Die Elemente stehen vertikal untereinander.

Das ist oft der erste Hebel für responsive Layouts: mobil `column`, später `row`.

```css
.layout {
  display: flex;
  flex-direction: column;
}

@media (min-width: 60rem) {
  .layout {
    flex-direction: row;
  }
}
```

<br><br><br>

### ↔️ `justify-content`: Wie werden Elemente entlang der Hauptachse verteilt?

Wenn die Hauptachse horizontal ist, verteilt `justify-content` die Elemente horizontal. Wenn die Hauptachse vertikal ist, dann vertikal.

Beispiel:

```css
.container {
  display: flex;
  justify-content: center;
}
```

Die Elemente werden in der Mitte der Hauptachse platziert.

Wichtige Werte:

- `flex-start` – am Anfang
- `center` – in der Mitte
- `flex-end` – am Ende
- `space-between` – erster ganz links, letzter ganz rechts, dazwischen gleichmäßig verteilt
- `space-around` – um jedes Item herum Platz
- `space-evenly` – überall gleichmäßiger Abstand

Beispiel für eine Navigationsleiste:

```css
nav ul {
  display: flex;
  justify-content: space-between;
}
```

<br><br><br>

### ↕️ `align-items`: Wie werden Elemente auf der Querachse ausgerichtet?

Wenn die Hauptachse horizontal ist, dann ist die Querachse vertikal. `align-items` regelt dann also die vertikale Ausrichtung.

```css
.container {
  display: flex;
  align-items: center;
}
```

Damit werden die Kinder in der Querachse zentriert.

Häufige Werte:

- `stretch` – Standard, Elemente werden gestreckt
- `flex-start` – oben bzw. am Anfang der Querachse
- `center` – mittig
- `flex-end` – unten bzw. am Ende
- `baseline` – an Textgrundlinien ausgerichtet

Beispiel mit Buttons unterschiedlicher Höhe:

```css
.actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
```

<br><br><br>

### 🧩 `gap`: Saubere Abstände ohne Margin-Gefrickel

Früher wurden Abstände zwischen Flex-Items oft mit komplizierten Margin-Regeln gebaut. Heute ist `gap` die sauberere Lösung.

```css
.container {
  display: flex;
  gap: 1rem;
}
```

Damit bekommen alle direkten Flex-Items gleichmäßige Abstände. Das ist einfacher lesbar und meist robuster.

Gerade beim Lernen ist `gap` Gold wert, weil du Abstände klar dort definierst, wo die Gruppe gesteuert wird: im Container.

<br><br><br>

### 📏 `flex`: Wie stark darf ein Element wachsen oder schrumpfen?

Die Kurzschreibweise `flex` kombiniert drei Dinge:

```css
.item {
  flex: 1 1 200px;
}
```

Das bedeutet:

- `1` → darf wachsen
- `1` → darf schrumpfen
- `200px` → Start- oder Basisbreite

Wenn alle Items `flex: 1` bekommen, teilen sie sich den Platz gleichmäßig.

```css
.container {
  display: flex;
  gap: 1rem;
}

.item {
  flex: 1;
}
```

Dann werden alle Kinder gleich breit, sofern der verfügbare Platz das zulässt.

Wenn eins doppelt so viel Raum bekommen soll:

```css
.item-large {
  flex: 2;
}

.item-small {
  flex: 1;
}
```

Dann erhält das erste ungefähr doppelt so viel flexiblen Platz.

<br><br><br>

### 🔁 `flex-wrap`: Was passiert, wenn der Platz nicht reicht?

Standardmäßig versucht Flexbox, alles in einer Zeile oder Spalte zu halten. Das kann auf kleinen Bildschirmen zu eng werden. Mit `flex-wrap: wrap` dürfen Elemente umbrechen.

```css
.container {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
```

Das ist besonders nützlich für:

- Karten
- Tag-Listen
- Button-Gruppen
- kleine Galerien

So verhinderst du, dass alles gequetscht wird.

<br><br><br>

### 🪄 `order`: Reihenfolge verändern

Mit `order` kannst du die visuelle Reihenfolge von Flex-Items ändern.

```css
.first {
  order: 2;
}

.second {
  order: 1;
}
```

Dann wird `.second` vor `.first` angezeigt.

Aber hier ist Vorsicht wichtig: Die HTML-Reihenfolge bleibt dieselbe. Screenreader, Tab-Reihenfolge und andere logische Abläufe orientieren sich oft weiter an der Dokumentstruktur. Deshalb sollte `order` eher sparsam und bewusst eingesetzt werden ([order](https://developer.mozilla.org/en-US/docs/Web/CSS/order)).

<br><br><br>

### 🏗️ Ein komplettes Beispiel: einfache responsive Leiste

```html
<header class="header">
  <div class="logo">Logo</div>
  <nav class="menu">
    <a href="#">Start</a>
    <a href="#">Kurse</a>
    <a href="#">Kontakt</a>
  </nav>
</header>
```

```css
.header {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding: 1rem;
  border-bottom: 1px solid #ddd;
}

.menu {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

@media (min-width: 48rem) {
  .header {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .menu {
    flex-direction: row;
    gap: 1rem;
  }
}
```

Was hier passiert:

- Auf kleinen Bildschirmen stehen Logo und Menü untereinander.
- Die Links im Menü stehen ebenfalls untereinander.
- Auf größeren Bildschirmen liegen Header-Inhalte nebeneinander.
- Das Menü wird horizontal.

Dieses Beispiel zeigt sehr schön, wie responsives Design, Box-Modell-Denken und Flexbox zusammenarbeiten.

<br><br><br>

## 🧠 Warum Box-Modell und Flexbox zusammengehören

Beim echten Layouten brauchst du fast immer beides gleichzeitig.

Das Box-Modell beantwortet Fragen wie:

- Warum ist dieses Element größer als gedacht?
- Woher kommt dieser Abstand?
- Ist das Padding zu groß?
- Addiert sich der Border zur Breite?

Flexbox beantwortet Fragen wie:

- Warum stehen diese Elemente nicht nebeneinander?
- Wie bekomme ich sie in die Mitte?
- Warum bricht das Layout nicht um?
- Wie verteile ich den Platz sinnvoll?

Wenn du diese beiden Themen sauber verstehst, kannst du schon sehr viele typische Web-Layouts bauen:

- horizontale und vertikale Navigationen
- Kartenlayouts
- zweispaltige Inhaltsbereiche
- Kopf- und Fußbereiche
- responsive Inhaltsgruppen
- einfache Dashboards

Genau deshalb gehören Box-Modell und Flexbox zu den wichtigsten Core-Tech-Fundamentals im Web.
