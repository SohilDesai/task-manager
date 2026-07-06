// page.js
// Component: Home
// Purpose: the "/" route. Renders the static page header and hands
//   off to TaskBoard for everything interactive.
// Type: Server Component — no hooks, no event handlers, no
//   localStorage calls in this file, so Next.js can render it on
//   the server and send plain HTML. Only TaskBoard (and everything
//   inside it) actually needs to ship as client-side JavaScript.
//   Keeping the header here instead of inside TaskBoard is a small
//   thing, but it's why the client bundle stays smaller than it
//   would if the whole page were one giant "use client" component.
// Props: none — route files don't take custom props.
import TaskBoard from "@/components/TaskBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-canvas py-10 px-4 sm:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Just presentational text, no state involved, which is
            exactly why it lives in this Server Component and not
            inside TaskBoard. */}
        <header className="mb-8 border-b-2 border-ink pb-4">
          <p className="font-data text-xs uppercase tracking-[0.2em] text-muted">
            Personal Operations
          </p>
          <h1 className="font-display text-4xl text-ink">Task Ledger</h1>
          <p className="mt-1 text-sm text-muted">
            Every task you add becomes a line item below — check it off, filter
            the ledger, or clear settled entries once you're done with them.
          </p>
        </header>

        {/* TaskBoard needs useState + useEffect to hold task data and
            keep it synced with localStorage, so it has to be a
            Client Component — Server Components can't use hooks. */}
        <TaskBoard />
      </div>
    </main>
  );
}
