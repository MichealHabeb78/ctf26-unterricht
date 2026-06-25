# Individual Learning Phase: Designing a Simple HTML Page with CSS

## Your Goal

You will design a small HTML page on a realistic topic using CSS. In doing so, you will practice building CSS rules, integrating CSS into HTML, using element, class, and ID selectors, using colors, and designing texts for readability.

## What you need

- a code editor
- a browser
- a project folder with at least these files:
  - `index.html`
  - `styles.css`

## Schedule

- 10 minutes: Set up project and prepare content
- 15 minutes: Core Task 1
- 15 minutes: Core Task 2
- 20 minutes: Core Task 3
- 25 minutes: Core Task 4
- 20 minutes: Core Task 5
- 15 minutes: Extension Tasks
- 10 minutes: Review and Reflection

## Core Tasks

### Task 1:

Prepare Project Page **Goal:** You will create a simple HTML page with meaningful content that you can later style with CSS.

**Instructions:** In `index.html`, create a small information page for a fictional learning offer, for example, "Web Basics compact." Include at least the following content:
- a main heading
- a short introductory text
- a subheading "What you will learn"
- a list with 3 to 5 items
- a subheading "Course Info"
- a short paragraph with date, location, or format
- a highlighted notice, for example, "Only a few spots left"
- a contact section with an email address

Already assign meaningful classes and exactly one ID that you can later style specifically.

**Expected Outcome / Target State:** Your HTML page is fully visible in the browser and contains clearly recognizable sections with headings, paragraphs, a list, and a marked notice.

### Task 2:

Integrate First CSS Rules Internally **Goal:** You will practice building CSS rules directly within the HTML file.

**Instructions:** First, integrate CSS internally using a `<style>` element in the `<head>` of your HTML file. Create several simple CSS rules and use them to format:
- the main heading
- all paragraphs
- the list
- the highlighted notice

Ensure that each rule consists of a selector, property, and value. Use at least:
- a font size
- a font family or font style
- a text color
- a background color

**Expected Outcome / Target State:** Your page shows initial visible formatting through internal CSS. You clearly recognize which HTML elements are changed by which CSS rules.

### Task 3:

Externalize CSS **Goal:** You will integrate an external CSS file and neatly separate structure from styling.

**Instructions:** Create the `styles.css` file and link it in `index.html`. Transfer your existing CSS rules from the internal `<style>` section to the external file. Then, completely remove the internal CSS.

Extend your external CSS file with at least 3 additional rules.

**Expected Outcome / Target State:** The formatting continues to work, even though all CSS rules are now in `styles.css`. Your HTML file no longer contains internal CSS.

### Task 4:

Use Selectors Purposefully **Goal:** You will consciously use element, class, and ID selectors.

**Instructions:** Supplement and revise your CSS file so that you use all three selector types:
- Element selector for general formatting, for example, for `body`, `h1`, `p`, or `li`
- Class selector for reusable styling, for example, for info texts, notices, or the contact section
- ID selector for exactly one important element, for example, the highlighted notice

Also, use different color values:
- at least one color name
- at least one hex value
- at least one RGB value

**Expected Outcome / Target State:** Your CSS file visibly contains different selector types and multiple color value notations. The most important areas of your page are visually distinguishable.

### Task 5:

Design Text for Readability and Clarity **Goal:** You will specifically improve text presentation with CSS.

**Instructions:** Optimize the readability of your page. Adjust at least these properties:
- `font-size`
- `font-style` or `font-weight`
- `line-height`

Specifically revise:
- running texts
- headings
- list content
- the notice text

Ensure that headings clearly stand out from the running text and that longer texts become more pleasant to read.

**Expected Outcome / Target State:** Your page appears more structured, calmer, and more readable. Headings, paragraphs, lists, and notice text are typographically well-designed.

## Extension Tasks

### Extension Task 1: Design Two Types of Notices

**Goal:** You will use classes to style similar elements with different meanings.

**Instructions:** Add two additional notice boxes to your HTML file, for example:
- "Registration until Friday"
- "Please bring your laptop"

Assign appropriate classes, for instance, for a neutral notice and an important notice. Style both boxes differently with text color, background color, and font weight.

**Expected Outcome / Target State:** You have several notice boxes with clearly distinguishable designs, controlled via classes.

### Extension Task 2: Second Page with the Same CSS

**Goal:** You will use an external CSS file multiple times.

**Instructions:** Create a second HTML file, for example, `contact.html` or `schedule.html`. Add new content there, but link the same `styles.css`. Again, use similar elements like headings, paragraphs, and lists.

**Expected Outcome / Target State:** The second page is also styled without you having to create a new CSS file. You recognize the advantage of external CSS.

### Extension Task 3: Deliberately Revise Design

**Goal:** You will refine your appearance through consistent text and color design.

**Instructions:** Review your current design and improve it based on these points:
- consistent colors for similar content
- clear hierarchy for headings
- easily readable paragraph sizes
- pleasant line height
- visible highlighting for important information

Adjust your CSS rules accordingly, without fundamentally changing the HTML structure.

**Expected Outcome / Target State:** Your page appears as a cohesive small web project with consistent design.

## Important Notes

- Work step-by-step and test in the browser after each change.
- Pay attention to the correct spelling of selectors, properties, and values.
- Assign classes multiple times only if you want to reuse the same styling.
- Use an ID for exactly one element only.
- Keep your CSS file organized and group similar rules together meaningfully.

## Reflection Questions

- How do you recognize the difference between element, class, and ID selectors in your code?
- What were the advantages of externalizing CSS rules into a separate file?
- Which color values did you use and why?
- Which changes most significantly improved the readability of your texts?
- Which CSS rules would you add or revise in a next step?