# Allii MVP UI — MVC (React + Vite + Tailwind)

This project restructures the prototype into an MVC-style React app:

- **Models (`src/models/`)**: domain data + pure functions (filtering, counts, transitions).
- **Controllers (`src/controllers/`)**: stateful logic (`useUniboxController`) that wires models to views.
- **Views (`src/views/`)**: presentational components only (tabs and small components).
- **Tests (`src/tests/`)**: lightweight console tests that validate model behavior in the browser.

## Install & Run
```bash
npm install
npm run dev
```
Visit the printed local URL (e.g. http://localhost:5173) and open your browser console to see test output:
**[Allii MVC DevTests]**

## Build
```bash
npm run build
npm run preview
```

## Key Files
- `src/models/email.js` — statuses, mock data, pure helpers (filter, counts, transitions).
- `src/controllers/uniboxController.js` — React hook managing state/actions.
- `src/views/App.jsx` — layout + routing between tabs.
- `src/views/UniboxView.jsx` — Unibox list & composer.
- `src/views/TrackerView.jsx` — editable table for shipping/product.
- `src/views/MetricsView.jsx` — stat cards.
- `src/views/components/*` — Header, SidebarBtn, StatusBadge, StatCard.
- `src/tests/devTests.jsx` — console-logged tests.

## Notes / Decisions
- The original syntax error on the sidebar button is fixed.
- Scroll behavior: sidebar and main content use `overflow-y-auto` with height constraints.
- Controller isolates all state transitions (approving, updating tracker) for easier unit testing or future Redux/Zustand migration.

## Confirm Expected Behavior
Please confirm the intended flows so I can codify them and add more tests:
1. **Approve & Send**: Should a *Flagged* thread become **Interested** (current) or **Opted-in**?
2. **Draft lifecycle**: Clear after send, or persist within the thread?
3. **Tracker edits**: Auto-apply (current) or require `Save`?
4. Additional statuses or transitions needed (e.g., *Shipped*, *Posted*)?

Once confirmed, I’ll update the controller/model and extend tests accordingly.
