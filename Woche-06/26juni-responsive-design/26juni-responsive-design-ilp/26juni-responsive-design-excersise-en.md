# Individual Learning Phase: Responsive Layout with Box Model and Flexbox

## Your Goal

You will create a small responsive website using a mobile-first approach. In doing so, you will consciously use the box model, build a simple layout with Flexbox, and adapt the display for different screen sizes.

## What you need

- a code editor
- a modern browser
- a project folder with:
  - `index.html`
  - `style.css`
- browser developer tools for different screen sizes
- optional: 3-4 free sample images or placeholder images

## Time Planning

- **10 minutes:** Task 1
- **20 minutes:** Task 2
- **25 minutes:** Task 3
- **25 minutes:** Task 4
- **20 minutes:** Task 5
- **10 minutes:** Review results and reflection
- **10 minutes buffer / extension**

## Basic Tasks

### Task 1: Project Foundation and Page Structure
**Goal:** You will create a clean HTML basic structure for a small responsive website.

**Assignment:**
Create a simple website for a realistic example, e.g., a course page, a mini-portfolio, a product overview, or an event page.
In `index.html`, include at least these sections:

- `header` with page title
- a short introduction or hero section
- a navigation area with at least 3 links
- a content area with at least 3 cards or boxes
- a `footer`

Use meaningful HTML elements like `header`, `nav`, `main`, `section`, `article`, and `footer`. Link the CSS file cleanly with the HTML.

**Expected Result / Target State:**
You have a functional HTML page with a clear structure. All content is visible in the browser, even if it is still largely unstyled.

### Task 2: Make the Box Model Visible
**Goal:** You will purposefully use margin, border, padding, and content and recognize their influence on the layout.

**Assignment:**
Now style the basic elements of your page in `style.css`.
Address at least these points:

- give `body` an easily readable font and a meaningful default spacing
- set visible backgrounds or borders for the header, navigation, cards, and footer
- consciously work with:
  - `margin`
  - `padding`
  - `border`
- give the cards or boxes a fixed internal structure so that the box model becomes clearly recognizable
- test in the browser how changes to margin and padding affect the spacing

Document directly in the CSS with short comments where you have particularly used the box model.

**Expected Result / Target State:**
Your page has clearly recognizable internal and external spacing. The differences between content, padding, border, and margin are visible in the layout.

### Task 3: Create Mobile-First Basic Layout
**Goal:** You will first develop a usable layout for small screens.

**Assignment:**
Design your page initially for smartphone width. Work without media queries as a starting point.
Pay attention to these requirements:

- all content is stacked vertically in a single column
- text is easily readable
- buttons or links are easily clickable
- images or boxes do not run off the screen
- use meaningful widths like `width: 100%`, `max-width`, or similar simple means

Check your page in a narrow view, e.g., with the browser's developer tools.

**Expected Result / Target State:**
Your page functions cleanly in a narrow view. Nothing overlaps, nothing extends sideways off the screen, and the content is easily readable.

### Task 4: Use Flexbox for Navigation and Content Area
**Goal:** You will build a flexible layout with Flexbox and control the alignment and arrangement of elements.

**Assignment:**
Use Flexbox in at least two places on your page:

1.  **Navigation**
    - arrange the navigation links with Flexbox
    - decide for the mobile view whether the links should be stacked or arranged with spacing

2.  **Card or Box Area**
    - use Flexbox for the area with your 3 or more cards
    - work with properties like:
      - `display: flex`
      - `flex-direction`
      - `justify-content`
      - `align-items`
      - `gap`
      - optional `flex-wrap`

Ensure that your layout remains sensible in the mobile view.

**Expected Result / Target State:**
At least two areas of your page are controlled with Flexbox. The arrangement of elements is visibly more flexible and clearer than before.

### Task 5: Responsive Adaptation for Larger Screen Sizes
**Goal:** You will adapt your mobile-first layout with Media Queries for larger displays.

**Assignment:**
Extend your page with at least one breakpoint for tablet or desktop.
Adapt at least these points:

- rearrange navigation differently than in the mobile view
- display cards or boxes in multiple columns
- optimize spacing and widths for larger screens
- change the alignment of individual Flexbox areas if necessary

Work according to the mobile-first principle: The mobile version remains the basis, and you only add what is necessary for larger screens.
Test your page in at least three widths, e.g., small, medium, and large.

**Expected Result / Target State:**
Your page visibly reacts to different screen sizes. The mobile view remains functional, and on larger displays, your layout utilizes space more effectively.

## Extension Tasks

### Extension Task 1: Add a Second Breakpoint
**Goal:** You will refine your responsive behavior for another screen size.

**Assignment:**
Add a second breakpoint.
Consider how your layout should meaningfully differ between smartphone, tablet, and desktop.
Additionally adjust at least two of the following points:

- number of columns in the card area
- inner and outer spacing
- font sizes
- width of the main content
- arrangement of navigation or hero section

**Expected Result / Target State:**
Your page displays clearly distinguishable, but consistent layouts on at least three screen sizes.

### Extension Task 2: Improve Flexbox Alignment Precisely
**Goal:** You will use Flexbox more precisely to align content cleanly.

**Assignment:**
Choose an area of your page that still seems uneven or inconsistent, e.g., cards with texts of different lengths.
Improve this area precisely with Flexbox:

- equalize card heights or distribute evenly
- align buttons or links to the bottom edge of the cards
- arrange headings, text, and actions in a stable structure

**Expected Result / Target State:**
The chosen area appears more organized. The alignment is consistent, even if content lengths vary.

### Extension Task 3: Small Design Optimization for Real Usability
**Goal:** You will make your page more practical and user-friendly.

**Assignment:**
Add at least three practical improvements, for example:

- Hover effect for links or buttons
- clearly recognizable active or focused elements
- meaningfully use `box-sizing: border-box`
- images with a consistent presentation
- more readable line lengths
- clearer visual separation of sections

**Expected Result / Target State:**
Your page appears more finished, user-friendly, and technically cleaner.

## Important Notes

- Work step-by-step and test in the browser after every major change.
- Save HTML and CSS separately and neatly organized.
- For the mobile view, first use standard rules and then add media queries for larger widths.
- Ensure that content does not extend outside the viewport.
- Check with developer tools at least a small, a medium, and a large screen width.
- Write short CSS comments where you consciously use the box model, Flexbox, or breakpoints.

## Reflection Questions

- Where did you most clearly use the box model?
- What differences do you see between margin and padding in your layout?
- What advantages did the mobile-first approach have for your setup?
- Where did Flexbox particularly help you?
- Which adjustment was most important for larger screens?
- What would you improve next if you had another 30 minutes?