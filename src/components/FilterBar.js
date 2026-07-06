// FilterBar.js
// Component: FilterBar
// Purpose: lets the user pick which tasks show up in the list —
//   All, Active, or Done. Lives in the sidebar as a stack of
//   buttons rather than a row above the list, which is the layout
//   twist for this design.
// Type: Client Component ("use client") — has onClick handlers.
// Props:
//   currentFilter — "all" | "active" | "done", owned by TaskBoard.
//     FilterBar only reads it to know which button to highlight.
//   onFilterChange — fired with the new filter key when a button is
//     clicked. FilterBar never stores the filter itself, it just
//     asks TaskBoard to change it — otherwise you'd end up with two
//     different copies of "what the filter is" that could disagree.
"use client";

// Defined outside the component so it isn't recreated every render —
// it's fixed config, not something derived from props or state.
const FILTERS = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "done", label: "Done" },
];

export default function FilterBar({ currentFilter, onFilterChange }) {
  return (
    <nav aria-label="Filter tasks" className="rounded-md border border-line bg-surface p-3">
      <p className="font-data mb-2 text-[11px] uppercase tracking-[0.15em] text-muted">
        View
      </p>
      <div className="flex flex-col gap-1">
        {FILTERS.map(({ key, label }) => {
          // Conditional render: this decides which of two visual
          // states a button gets, based on whether its key matches
          // the filter currently sitting in TaskBoard's state.
          const isSelected = currentFilter === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onFilterChange(key)}
              aria-pressed={isSelected}
              className={
                isSelected
                  ? "rounded px-3 py-2 text-left text-sm font-semibold bg-accent text-white"
                  : "rounded px-3 py-2 text-left text-sm text-ink hover:bg-surface-alt"
              }
            >
              {label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
