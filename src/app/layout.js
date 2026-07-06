// layout.js
// Component: RootLayout
// Purpose: the one wrapper Next.js needs around every page — has to
//   exist somewhere so there's an <html>/<body> for React to render into.
// Type: Server Component (no "use client" — nothing here touches state,
//   effects, or the browser, so there's no reason to ship it as JS).
// Props: children — whatever page.js is currently rendering.
import "./globals.css";

// Exporting `metadata` is the App Router's way of setting the page
// <title> and meta description without hand-writing a <head> tag.
export const metadata = {
  title: "Task Ledger",
  description: "A personal task manager built with Next.js, React, and Tailwind CSS.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
