// TaskList.js
// Component: TaskList
// Purpose: lays out whatever tasks it's handed as ledger rows, or
//   shows an empty-state message if there's nothing to show. It
//   doesn't decide which tasks are visible — TaskBoard already
//   filtered the array before this component ever sees it.
// Type: Client Component ("use client") — not because this file
//   itself needs hooks, but because it renders TaskCard, which does,
//   and both live inside TaskBoard's already-client subtree.
// Props:
//   tasks — the already-filtered array to display.
//   onToggle / onDelete — passed straight through to each TaskCard
//     unchanged. TaskList just relays these, since it doesn't own
//     the task data and has no reason to know how toggling or
//     deleting actually works under the hood.
//
// TaskList also works out one thing on its own: a rowNumber for each
// card, based on where it lands in the array (see the .map below).
"use client";

import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onToggle, onDelete }) {
  // An empty ledger and a "filtered down to nothing" view both look
  // like zero rows, so show one clear message instead of a blank box
  // someone might mistake for a loading state or a bug.
  if (tasks.length === 0) {
    return (
      <div className="rounded-md border border-dashed border-line bg-surface-alt p-8 text-center text-sm text-muted">
        No line items here yet.
      </div>
    );
  }

  return (
    <ol className="flex flex-col gap-2">
      {/* key is task.id, not the array index — if a task gets deleted
          from the middle of the list, every task after it would shift
          into a different index, and using index as key could make
          React match the wrong row to the wrong task during
          reconciliation. id stays stable no matter what happens
          around it. */}
      {tasks.map((task, index) => (
        <TaskCard
          key={task.id}
          id={task.id}
          title={task.title}
          done={task.done}
          // rowNumber is this task's position in the CURRENTLY VISIBLE
          // list, so it's computed here from the map index rather than
          // stored on the task object — it's meant to change when the
          // filter changes, unlike id which never changes.
          rowNumber={index + 1}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ol>
  );
}
