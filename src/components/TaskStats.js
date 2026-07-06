// TaskStats.js
// Component: TaskStats
// Purpose: shows the live total/active/completed counts and holds
//   the "Clear completed" button. It doesn't do any counting on its
//   own — just displays numbers it's handed and fires a callback.
// Type: Client Component ("use client") — the Clear button needs an
//   onClick, and it sits alongside FilterBar in the same
//   already-client sidebar, so marking it consistently made sense.
// Props:
//   total / active / completed — numbers computed by TaskBoard from
//     the tasks array. These are derived values, not their own
//     state — see TaskBoard.js for why. TaskStats never recalculates
//     them itself, which keeps the counting logic in one place
//     instead of duplicated across every component that shows a number.
//   onClearCompleted — fired when "Clear completed" is clicked.
//     TaskStats doesn't know HOW tasks get removed (that's
//     TaskBoard's .filter() call) — it only knows the user asked for
//     it. Same "owner defines the function, child just calls it"
//     pattern as everywhere else in this app.
"use client";

export default function TaskStats({ total, active, completed, onClearCompleted }) {
  // Only show the clear button if there's actually something to
  // clear — offering an action with nothing for it to do isn't
  // useful, so it's hidden rather than shown disabled.
  const hasCompleted = completed > 0;

  return (
    <div className="rounded-md border border-line bg-surface p-3">
      <p className="font-data mb-2 text-[11px] uppercase tracking-[0.15em] text-muted">
        Ledger totals
      </p>

      {/* These read straight from props every render, so the moment
          TaskBoard's counts change, these numbers update on the next
          render automatically — nothing here has to manually
          "refresh." */}
      <dl className="flex flex-col gap-1.5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted">Total</dt>
          <dd className="font-data font-semibold text-ink">{total}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted">Active</dt>
          <dd className="font-data font-semibold text-accent">{active}</dd>
        </div>
        <div className="flex items-center justify-between">
          <dt className="text-muted">Completed</dt>
          <dd className="font-data font-semibold text-positive">{completed}</dd>
        </div>
      </dl>

      {hasCompleted && (
        <button
          type="button"
          onClick={onClearCompleted}
          className="mt-3 w-full rounded border border-danger px-3 py-1.5 text-xs font-semibold text-danger hover:bg-danger-soft"
        >
          Clear completed
        </button>
      )}
    </div>
  );
}
