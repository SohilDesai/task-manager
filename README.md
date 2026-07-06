# Task Ledger

A personal task manager built with **Next.js 16**, **React 19**, and **Tailwind CSS v4** for Project 10 (ISM 4212).

## Design direction

**Professional / ledger-style.** I wanted this to look less like a to-do app and more like a small ops tool — tasks as line items in a ledger rather than cards.

- Cool paper-gray background (`#eef1f5`) with white rows, steel-navy (`#1d4e89`) for primary actions. Green and red only ever show up to mean "done" and "delete" — never as decoration.
- Serif heading, monospace numbers. The row numbers, stats, and status chips all use a monospace font so they read as data, not prose.
- Sidebar filters (All / Active / Done) plus the live stats panel sit in a left rail instead of buttons above the list — that's the layout change from the workshop version.
- Each row has a colored left border (navy = active, green = done) instead of a badge or icon — that's the one "signature" visual thing I leaned into and kept everything else pretty restrained around it.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm run start
```

## Project structure

```
src/
  app/
    layout.js       # Root layout (Server Component)
    page.js         # Home route — page header + TaskBoard (Server Component)
    globals.css      # Tailwind import + design tokens
  components/
    TaskBoard.js     # Owns all state — Client Component
    FilterBar.js     # Sidebar filter buttons — Client Component
    TaskStats.js     # Live counts + Clear completed — Client Component
    AddTaskForm.js   # Controlled add-task form — Client Component
    TaskList.js      # Renders the filtered list — Client Component
    TaskCard.js      # Single ledger row — Client Component
```

## Features

- Add tasks — controlled form, blank/whitespace-only input is rejected
- Toggle done — checkbox flips status; done rows get strikethrough text, a muted color, a "Done" chip, and a green left border
- Delete tasks — removes one row for good
- Filter view — All / Active / Done, in the sidebar
- Stats bar — total / active / completed, computed live from the array every render (not stored separately, so it can't get out of sync)
- Clear completed — one click clears every done task; button only shows up once there's actually something to clear
- Persist on refresh — tasks save to localStorage on every change and reload on first render

## AI usage log

I used Claude for parts of this project. Trying to be specific about where, rather than a blanket "AI helped":

- **Scaffolding**: I gave Claude the assignment's required file structure and had it generate the initial Next.js App Router setup (`package.json`, `postcss.config.mjs`, the folder layout). This part is mostly boilerplate I'd have typed the same way from the workshop notes anyway.
- **Design direction**: I asked for a "professional/table-style" direction per the assignment's suggestions and had Claude propose a color palette and layout concept before writing any code. I pushed back on the first version — it originally put the filters as tabs above the task list, which felt too close to the workshop's layout, so I asked for a sidebar version instead, which is what's in the final app.
- **State logic**: The `tasks`/`filter` state, the derived counts, and the handler functions in `TaskBoard.js` follow the exact patterns from the Module 10 workshop (lazy `useState` initializer, the `typeof window` guard, `.map()`/`.filter()` for immutable updates). I had Claude draft these since the logic itself is basically identical to the workshop's `TaskBoard`, then I went through it function by function to make sure I could explain each one before keeping it.
- **Comments**: I asked Claude to write comments explaining *why* each pattern is used, not just what it does, per the assignment's example. I reworded a chunk of these myself afterward — the first draft used the same "══" header block format on every single file, which felt copy-pasted, so I simplified the formatting and rewrote some explanations in my own words after checking they were actually accurate against what I remember from lecture.
- **Bugs I hit myself, not AI-caused**: When I first tried running the generated `Main.sql`-style multi-step setup for an earlier project this semester, I ran into a MySQL "table already exists" issue from re-running a script — unrelated to this project, but it's part of why I was careful to double-check the `localStorage` try/catch logic here instead of assuming it would just work.
- **What I did not use AI for**: the actual palette hex values were adjusted by hand after looking at the generated ones in the browser — the first accent blue Claude picked was too close to a generic Bootstrap blue, so I darkened it. I also wrote the row-numbering idea myself (numbering line items in an actual ledger) and asked Claude to implement it, rather than it being suggested to me.

Net effect: the state management approach and the overall page structure closely track the workshop, which is intentional since the assignment is testing whether I understand those exact concepts — the design direction, layout decisions, and comment wording are where I made independent choices and revisions.
