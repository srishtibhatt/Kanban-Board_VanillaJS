# Kanban Task Board

## 🧩 Why the code is split into modules

- `render.js` — Responsible only for producing and updating the DOM. Keeping rendering logic isolated makes it easy to change UI details (templating, ordering, grouping) without touching data persistence or interaction logic.
- `storage.js` — Single place for persistence (localStorage). This makes loading, saving, and ID generation consistent across the app and simplifies testing.
- `dragdrop.js` — Handles user interactions for dragging and dropping. 

This separation follows the single-responsibility principle and reduces bugs.

## ⚡ How I ensure only changed DOM elements are updated (not full re-renders)

- I avoid calling `innerHTML = ''` for lists. Instead, `render.js`:
  - Collects the tasks that should be shown in each column (filtered + sorted).
  - Builds a map of existing DOM nodes keyed by task `data-id`.
  - Reuses existing nodes when a task still exists, updating only content that changed.
  - Inserts/moves nodes to match the desired sorted order (using `insertBefore`).
  - Removes leftover nodes that no longer correspond to tasks.

## 💡 One additional feature to add next (and how I'd implement it)

Feature: Task due dates + calendar view

- Data model: add an optional `dueDate` ISO string to the task object.
- UI: show a small date chip on each task card and provide a calendar or timeline view to filter tasks by date range.
- How can i achieve that:
  1. Update `storage.js` so new tasks can include `dueDate` and ensure existing tasks remain compatible.
  2. Update `render.js` to render the date chip and allow sorting by date (configurable: priority first or due date first).
  3. Add a small date picker to the task form (`<input type="date">`) and wire it through `main.js`.
  4. Optionally add a calendar view that reads tasks and groups them by day/week.

