// TaskCard.js
// Component: TaskCard
// Purpose: one ledger row — row number, status checkbox, title,
//   status chip, delete button. Fires callbacks up when the user
//   interacts, never touches task data directly.
// Type: Client Component ("use client") — checkbox onChange and
//   button onClick both need to run in the browser.
// Props:
//   id — stable id for this task, sent back up through
//     onToggle/onDelete so TaskBoard knows which task to change.
//   title — the task text.
//   done — drives every visual difference between an active row and
//     a completed one (see the ternaries below).
//   rowNumber — this row's position (1-based) in the visible list,
//     handed down from TaskList.
//   onToggle / onDelete — owned by TaskBoard, since that's where
//     tasks actually lives. TaskCard is the trigger, not the logic.
"use client";

export default function TaskCard({ id, title, done, rowNumber, onToggle, onDelete }) {
  // `done` decides between two full visual treatments — title style,
  // chip color, and the left accent bar — so a completed row is
  // obvious at a glance without having to actually read the text.
  const titleClass = done ? "text-muted line-through" : "text-ink";

  const chipClass = done
    ? "bg-positive-soft text-positive"
    : "bg-accent-soft text-accent";

  // The colored left edge is this row's one signature detail —
  // instead of a small dot or icon, the whole left border of the row
  // reads as a status flag, similar to how a real ledger sometimes
  // uses a colored tab on a line item.
  const accentBorderClass = done ? "border-l-positive" : "border-l-accent";

  return (
    <li
      className={`flex items-center gap-3 rounded-md border border-line border-l-4 bg-surface px-3 py-2.5 ${accentBorderClass}`}
    >
      {/* Purely presentational — comes straight from the rowNumber
          prop TaskList already calculated. */}
      <span className="font-data w-6 shrink-0 text-right text-xs text-muted">
        {rowNumber}
      </span>

      {/* checked mirrors `done`; onChange calls onToggle(id) instead
          of managing its own state — this checkbox is a stand-in for
          the row's status, not an independent form field. */}
      <input
        type="checkbox"
        checked={done}
        onChange={() => onToggle(id)}
        aria-label={done ? `Mark "${title}" as active` : `Mark "${title}" as done`}
        className="h-4 w-4 shrink-0 accent-accent"
      />

      <span className={`flex-1 truncate text-sm ${titleClass}`}>{title}</span>

      <span className={`font-data shrink-0 rounded px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${chipClass}`}>
        {done ? "Done" : "Active"}
      </span>

      <button
        type="button"
        onClick={() => onDelete(id)}
        aria-label={`Delete "${title}"`}
        className="shrink-0 rounded px-2 py-1 text-xs font-semibold text-danger hover:bg-danger-soft"
      >
        Delete
      </button>
    </li>
  );
}
