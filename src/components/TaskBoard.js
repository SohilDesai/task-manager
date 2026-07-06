// TaskBoard.js
// Component: TaskBoard
// Purpose: this is the "brain" of the app. It's the only component
//   that holds the actual tasks array — everything else just
//   receives data as props and calls a function when the user does
//   something. That's the "lifting state up" pattern from the
//   workshop: one owner for the state, everyone else reads down and
//   reports up.
// Type: Client Component ("use client") — needs useState, useEffect,
//   and localStorage, none of which exist on the server.
// Props: none — this sits at the top of the interactive part of the
//   tree; page.js renders it directly.
"use client";

import { useState, useEffect } from "react";
import TaskStats from "./TaskStats";
import FilterBar from "./FilterBar";
import AddTaskForm from "./AddTaskForm";
import TaskList from "./TaskList";

// One constant for the localStorage key instead of retyping the
// string in the read and the write — if I ever rename it I only
// have to change it here.
const STORAGE_KEY = "task-ledger.tasks";

export default function TaskBoard() {
  // --- tasks state ---
  // Needs to be state (not a plain variable) because adding/toggling/
  // deleting a task has to trigger a re-render, and only a state
  // setter does that in React.
  //
  // I'm using the lazy initializer form (a function, not the parsed
  // value directly) so the localStorage read + JSON.parse only runs
  // once, on mount — passing useState(JSON.parse(...)) directly would
  // re-run that parse on literally every render even though the
  // saved value never changes after the first read.
  //
  // The typeof window check matters because Next.js renders this
  // component once on the server first (to build the initial HTML),
  // and the server doesn't have window/localStorage at all — trying
  // to read it there throws and crashes the render. So: no window
  // means we're on the server, just start with an empty array, and
  // the real saved tasks get picked up once this runs again in the
  // browser after mount.
  const [tasks, setTasks] = useState(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      // if localStorage has garbage in it somehow, don't crash the
      // whole app over it — just start fresh
      return [];
    }
  });

  // --- filter state ---
  // Separate useState call from tasks on purpose. They change for
  // completely different reasons — clicking a filter button never
  // touches the task list, and adding a task never touches the
  // filter — so there's no benefit to bundling them into one object,
  // it would just mean every filter click also copies the tasks
  // array for no reason.
  const [filter, setFilter] = useState("all");

  // --- effect: keep localStorage in sync ---
  // This effect exists to sync React state with something OUTSIDE of
  // React — localStorage, which is a browser API, not a React
  // concept. That's what effects are for.
  //
  // Dependency array is [tasks], meaning this only re-runs when tasks
  // actually changes. filter is deliberately not in there — flipping
  // a filter button is just a view preference, it shouldn't trigger a
  // write to storage. If I left the array off entirely this would
  // re-run after every single render for any reason at all, which is
  // wasteful and can cause bugs that are hard to track down later.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // --- derived values, NOT stored in state ---
  // totalCount / completedCount / activeCount / visibleTasks are all
  // recalculated fresh from tasks + filter on every render. I
  // specifically did not put these in their own useState — if
  // activeCount were its own state value, I'd have to remember to
  // update it by hand every time tasks changes anywhere, and if I
  // missed a spot it would quietly go stale and show the wrong
  // number. Deriving it means it's always correct because it's
  // literally computed from the current tasks array every time.
  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.done).length;
  const activeCount = totalCount - completedCount;

  const visibleTasks = tasks.filter((task) => {
    if (filter === "active") return !task.done;
    if (filter === "done") return task.done;
    return true; // filter === "all"
  });

  // --- handlers, passed down as callback props ---
  // These live here because this is the only component holding
  // `tasks`. Children get handed a reference to the function they
  // need and call it — they never touch the array directly. Data
  // flows down as props, events flow up as function calls.

  function handleAddTask(title) {
    // New array via spread, not tasks.push(...). push() mutates the
    // existing array in place, so the array reference never
    // technically changes — and React decides whether to re-render by
    // comparing old vs. new state reference, so a mutated-in-place
    // array can get missed entirely. Spreading into a brand new array
    // guarantees React sees a different reference every time.
    const newTask = {
      id: crypto.randomUUID(),
      title,
      done: false,
      createdAt: Date.now(),
    };
    setTasks([...tasks, newTask]);
  }

  function handleToggleTask(id) {
    // .map() builds a new array; only the matching task gets replaced
    // with a new object ({ ...task, done: !task.done }), everything
    // else keeps its original reference untouched. If I mutated
    // task.done directly instead, the array and the object would both
    // keep their same references, and React could look at that and
    // conclude nothing changed — the checkbox would visually not
    // update even though the data technically did.
    setTasks(tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task)));
  }

  function handleDeleteTask(id) {
    // .filter() returns a new array with everything except the
    // deleted task — same reasoning as above, avoids mutating the
    // original array with something like splice().
    setTasks(tasks.filter((task) => task.id !== id));
  }

  function handleClearCompleted() {
    setTasks(tasks.filter((task) => !task.done));
  }

  return (
    // Sidebar layout instead of filter buttons across the top — this
    // is the layout decision the assignment asked for. Filters and
    // stats both describe "the whole ledger" so they're grouped
    // together on the left, separate from "add a line item" and
    // "view line items" on the right.
    <div className="grid grid-cols-1 gap-6 md:grid-cols-[220px_1fr]">
      <aside className="flex flex-col gap-4">
        <FilterBar currentFilter={filter} onFilterChange={setFilter} />
        <TaskStats
          total={totalCount}
          active={activeCount}
          completed={completedCount}
          onClearCompleted={handleClearCompleted}
        />
      </aside>

      <section className="flex flex-col gap-4">
        <AddTaskForm onAdd={handleAddTask} />
        <TaskList tasks={visibleTasks} onToggle={handleToggleTask} onDelete={handleDeleteTask} />
      </section>
    </div>
  );
}
