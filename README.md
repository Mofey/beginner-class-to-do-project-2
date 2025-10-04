# Teachable Site

A step-by-step learning roadmap to build the **Teachable Site** (HTML / CSS / ES6 JavaScript To-Do app). This README is written for teachers and learners: follow the steps in order, open the related project files, complete the exercises, and use the checkpoints to confirm understanding.

---

## Project overview

**Files**
- `html/index.html` — markup, structure, and accessible attributes  
- `css/styles.css` — design tokens, layout, and responsive styles  
- `js/script.js` — ES6 JavaScript app: state, DOM, events, and persistence

**Goal**
- Build a small, teachable To-Do app that demonstrates semantic HTML, accessible forms, responsive CSS, modern JavaScript (ES6), and `localStorage` persistence.

---

## How to use this README

1. Start at **Step 1** and follow the steps in order, concepts build on previous steps.  
2. For each step:
   - Read the concept summary.
   - Open the referenced file(s).
   - Complete the short exercises.
   - Use the classroom checkpoint to verify comprehension.

---

## Prerequisites

- Basic familiarity with a text editor (VS Code, etc.)
- A modern browser (Chrome/Edge/Firefox/Safari)
- Optional: Git for version control

---

# Learning Steps

## Step 1 — Project skeleton & file relationships
**Goal:** Understand how HTML, CSS and JS connect.

**Concepts**
- `html/index.html`, `css/styles.css`, `js/script.js`
- `<link rel="stylesheet">` and `<script type="module">`
- Semantic tags: `header`, `main`, `section`, `footer`

**Files:** `index.html`

**Exercises**
- Explain each major element in `index.html`.
- Point to where the To-Do UI is rendered.

**Checkpoint**
- Identify the To-Do form and describe its attributes like `aria-labelledby`.

---

## Step 2 — HTML fundamentals & accessibility
**Goal:** Learn semantic HTML, forms, and basic accessibility.

**Concepts**
- Headings, `<section>`, `<article>`
- Forms and labels (`<form>`, `<input>`, `<label>`)
- Accessibility: `aria-*`, `role`, `alt`, `aria-live`, `.sr-only`
- Importance of `id` attributes

**Files:** `html/index.html`

**Exercises**
- Add an accessible `type="date"` field with a proper label.
- Tab through the page to confirm logical focus order.

**Checkpoint**
- Explain why `aria-live="polite"` is used on the tasks list.

---

## Step 3 — CSS fundamentals & responsive layout
**Goal:** Understand CSS variables, Flexbox/Grid, and mobile-first design.

**Concepts**
- CSS custom properties (`:root`)
- `box-sizing: border-box`
- Flexbox for `.hero`, Grid for `.card-grid`
- Media queries and mobile-first approach
- Visible focus styles

**Files:** `css/styles.css`

**Exercises**
- Change `--color-primary` and observe the site.
- Modify `.hero-img` and test responsiveness.
- Add a `:hover` effect to `.card`.

**Checkpoint**
- Show how `.card-grid` changes at `min-width:700px`.

---

## Step 4 — JavaScript: DOM and events
**Goal:** Select DOM nodes and respond to user events.

**Concepts**
- `document.getElementById`, `addEventListener`
- `event.preventDefault()`
- Event delegation (`event.target`, `closest`)
- DOM manipulation with `innerHTML` and `createElement`

**Files:** `js/script.js`

**Exercises**
- Log the submit event object and inspect `event.target`.
- Convert one `innerHTML` render to `createElement` for a single item.

**Checkpoint**
- Explain how clicking Delete is handled via event delegation.

---

## Step 5 — ES6 features used
**Goal:** Understand ES6 syntax: `const`, `let`, arrow functions, template literals, spread, modules.

**Concepts**
- `const` vs `let`, arrow functions, template literals
- Object spread: `{ ...t, completed: !t.completed }`
- `type="module"` and `crypto.randomUUID()` fallback

**Files:** `js/script.js`

**Exercises**
- Rewrite an arrow function as a regular function.
- Add a template literal data attribute to `li` elements.

**Checkpoint**
- Demonstrate how the spread operator updates task objects.

---

## Step 6 — App state & data modeling
**Goal:** Understand the app's in-memory state and its mapping to the DOM.

**Concepts**
- `let tasks = []` state
- Task shape: `{ id, text, completed }`
- Pure functions vs side effects

**Files:** `js/script.js` (`addTask`, `toggleTask`, `deleteTask`)

**Exercises**
- Add `createdAt` to each task and render it.
- Implement `countCompleted()` and display it.

**Checkpoint**
- Explain `tasks = tasks.filter(...)` vs mutating the array.

---

## Step 7 — Persistence with localStorage
**Goal:** Store and restore state using `localStorage`.

**Concepts**
- `localStorage.getItem`, `localStorage.setItem`
- JSON serialization/deserialization and try/catch
- Storage key constant: `STORAGE_KEY`

**Files:** `js/script.js` (`loadTasks`, `saveTasks`)

**Exercises**
- Inspect `localStorage.getItem('teachable_tasks_v1')` in DevTools.
- Write a tiny migration step to upgrade older stored shapes.

**Checkpoint**
- Clear storage and reload to see demo tasks populate.

---

## Step 8 — Rendering & XSS safety
**Goal:** Learn safe rendering and why escaping input matters.

**Concepts**
- Dangers of unescaped `innerHTML`
- `escapeHtml` helper and use of `textContent`
- Safer alternatives: `createTextNode`, `textContent`

**Files:** `js/script.js` (`renderTasks`, `escapeHtml`)

**Exercises**
- Enter `<script>alert('x')</script>` as a task—verify no execution.
- Rebuild one list item with `createElement` + `textContent`.

**Checkpoint**
- Explain why `escapeHtml` prevents injection.

---

## Step 9 — UX polish & accessibility improvements
**Goal:** Improve keyboard usability and screen reader friendliness.

**Concepts**
- Keyboard interactions and focus management
- Proper ARIA exposure for state (`aria-checked` or native inputs)
- Use of `aria-live` and `input.focus()`

**Files:** `index.html`, `css/styles.css`, `js/script.js`

**Exercises**
- Make sure Add button has an accessible name and is keyboard reachable.
- Add `aria-checked` attributes or ensure checkbox state is exposed.

**Checkpoint**
- Demonstrate keyboard flow for adding and completing tasks.

---

## Step 10 — Testing and debugging
**Goal:** Learn manual and automated testing approaches.

**Concepts**
- Console debugging and breakpoints
- Manual test cases (add/toggle/delete/persist)
- Optional: unit tests (Jest + JSDOM) or E2E tests (Cypress/Playwright)

**Files:** `js/script.js`

**Exercises**
- Make a manual test checklist and run through it.
- (Optional) Add a Jest unit test for `addTask`.

**Checkpoint**
- Present the manual test checklist and results.

---

## Step 11 — Feature extensions (challenges)
**Ideas**
- Edit tasks inline
- Filter tabs: All / Active / Completed
- Persist ordering, add drag-and-drop
- Categories/tags with filtering
- CSS animations for add/remove
- Dark mode toggle with persisted preference

**Exercise**
- Implement one feature and demo it.

**Checkpoint**
- Demo your implemented feature and explain the code changes.

---

## Step 12 — Tooling, build & deployment (optional)
**Goal:** Turn the project into a deployable site.

**Concepts**
- Git: commits, branches, PRs
- Bundlers: Vite / Parcel (optional)
- Deploy static site: GitHub Pages, Netlify, Vercel
- `type="module"` considerations in bundlers

**Exercises**
- Initialize a Git repo, commit, and deploy to a static host.
- Add this README to the repo and include a live demo link.

**Checkpoint**
- Confirm a live URL showing the app.

---

## Step 13 — Next steps & growth path
**Directions**
- Reimplement in a framework (React / Vue / Svelte)
- Add TypeScript for stronger tooling
- Build a backend (Express, Fastify) to store tasks server-side
- Add automated end-to-end tests and CI

---

# Appendix

## Teaching tips & activities
- **Pair programming:** 20–30 minute feature sprints with rotation.  
- **Code walkthrough:** guided read of `renderTasks` and event delegation.  
- **Bug hunt:** introduce a bug (e.g., missing `preventDefault`) and have students find it.  
- **Mini quizzes:** 5-question checks on `localStorage`, event delegation, and ARIA.

## Quick glossary
- **DOM** — Document Object Model  
- **ARIA** — Accessible Rich Internet Applications attributes  
- **localStorage** — browser key/value storage for strings  
- **ES6** — modern JavaScript features (ES2015+)  
- **Event delegation** — single parent listener handling child events  
- **Template literal** — backtick string with `${}` interpolation
