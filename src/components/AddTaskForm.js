// AddTaskForm.js
// Component: AddTaskForm
// Purpose: lets the user type a new task and submit it. Only owns
//   the text currently being typed — it has no idea what's already
//   in the task list, and doesn't need to.
// Type: Client Component ("use client") — useState for the input
//   value, plus an onSubmit handler.
// Props:
//   onAdd — fired with the trimmed title once the user submits
//     something non-blank. This form doesn't append to any array
//     itself — TaskBoard owns tasks and is the only place that
//     builds the actual task object (id, done, createdAt). Keeping
//     that shape defined in one place means the form doesn't need
//     to know or care what a "task" looks like internally.
// Pattern: controlled component — the input's value always comes
//   from state (title), never from the DOM on its own. That's what
//   lets me trim/validate it and clear the field after submit.
"use client";

import { useState } from "react";

export default function AddTaskForm({ onAdd }) {
  // Has to be state, not a ref, because every keystroke needs to
  // immediately show up in the input — only a state setter causes
  // that re-render. A ref would let me read the value but wouldn't
  // make the UI update itself.
  const [title, setTitle] = useState("");

  function handleSubmit(e) {
    // Forms reload the page by default when submitted — e.preventDefault()
    // stops that so I can handle the submission in JS instead of
    // triggering a full page navigation.
    e.preventDefault();

    // trim() catches "   " (whitespace that looks blank but isn't
    // technically an empty string) so it gets rejected the same way
    // an actually-empty input would.
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd(trimmed);
    setTitle(""); // clear it so it's ready for the next task
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 rounded-md border border-line bg-surface p-3"
    >
      {/* value is always exactly `title` from state, and onChange is
          the only thing that's allowed to update it — that two-way
          binding is what makes this a controlled input. */}
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add a line item to the ledger…"
        aria-label="New task title"
        className="flex-1 rounded border border-line bg-surface-alt px-3 py-2 text-sm text-ink placeholder:text-muted focus:bg-white"
      />
      <button
        type="submit"
        className="rounded bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-ink"
      >
        Add
      </button>
    </form>
  );
}
