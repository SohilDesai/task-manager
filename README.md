# Task Ledger

<img width="1440" height="706" alt="Screenshot 2026-07-12 at 9 53 16 PM" src="https://github.com/user-attachments/assets/7a86cf10-7b40-4557-ae35-c4c67bfc0e51" />



A personal task manager built with **Next.js 16**, **React 19**, and **Tailwind CSS v4** for Project 10 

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

Features

Add tasks. It's a controlled form and it won't let you submit a blank task (or just spaces, I made sure of that lol)
Toggle done. Click the checkbox and it flips the task to done. Done tasks get crossed out, greyed out, a little "Done" chip, and a green bar on the left so you can tell at a glance
Delete tasks. Click delete and it's gone, no confirmation popup or anything, just gone
Filter view. All / Active / Done buttons in the sidebar, does what you'd think
Stats bar. Shows total/active/completed and it just recalculates from the task list every time instead of me trying to keep a separate counter updated (learned the hard way in the workshop that keeping a separate counter is how you get bugs)
Clear completed. Wipes all your done tasks in one click, and the button only even shows up if you have completed tasks, otherwise why would it be there
Persist on refresh. Saves to localStorage so your tasks don't disappear when you refresh the page

AI usage log
I used Claude and Chatgpt for parts of the project to assit with things below here:

Getting the project set up: I told Claude the file structure the assignment wanted and had it spit out the initial Next.js setup (package.json, the folder structure, all that config stuff). I would've typed basically the same thing myself following the workshop notes, it just saves time.
Figuring out the design: I told it I wanted to go with the "professional/table" direction from the assignment sheet and asked for color/layout ideas before any code got written. First version it gave me had the filter buttons as tabs above the list which honestly looked too much like the workshop version, so I told it to redo it as a sidebar instead, and that's what ended up in the final app.
The actual state management code: the tasks/filter state, the counting logic, all the handler functions in TaskBoard.js. This stuff basically follows the same pattern we did in the Module 10 workshop (the lazy useState thing, the typeof window check, using .map()/.filter() instead of mutating). I had Claude write a first draft of this since it's basically the same logic as the workshop just applied to my own app, then I actually went through every single function to make sure I could explain what it does and why before I kept it in.
Comments: I asked it to comment on why the code works a certain way instead of just saying what it's doing, since that's what the assignment wants. I ended up rewriting a bunch of the comments myself too. The first version used this big fancy header block on literally every file which felt way too uniform, so I simplified it and reworded some of the explanations in my own words after double checking they were actually right based on what we covered in class.
A bug I hit but didn't fully debug alone: refreshing the page after adding a task threw a "hydration mismatch" error (a React thing where the server and the browser render different content on the first load). I didn't know what that meant at first, so I went back and forth with Claude to actually understand what was happening and get it fixed. That one's on me to be honest about, it wasn't something I could've solved on my own yet.
Stuff I did without AI: I tweaked the actual color values by hand after looking at them in the browser, the blue Claude picked originally looked too much like generic Bootstrap blue so I darkened it myself. I also came up with the idea to number the rows like an actual ledger, and just had Claude implement that part.
