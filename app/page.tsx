import Link from "next/link";

export default function HomePage() {
  return (
    <div className="card">
      <h2>Welcome 👋</h2>
      <p>
        This is a minimal full‑stack notes app suitable for a basic college project.
        It demonstrates pages, API routes, and client components.
      </p>
      <p>
        Jump to the <Link href="/notes">Notes</Link> feature to add, edit, and delete notes.
      </p>
      <ul>
        <li>Simple UI with React components</li>
        <li>API routes for CRUD (in‑memory)</li>
        <li>Local persistence in your browser</li>
      </ul>
    </div>
  );
}
