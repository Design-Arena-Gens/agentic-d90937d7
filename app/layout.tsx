import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Student Notes App",
  description: "Minimal full-stack notes app for students",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <h1>Student Notes</h1>
            <nav>
              <Link href="/">Home</Link>
              <Link href="/notes">Notes</Link>
            </nav>
          </header>
          <main>{children}</main>
          <footer className="small" style={{ marginTop: "2rem" }}>
            Built with Next.js. Data is ephemeral on the server; persistent in your browser.
          </footer>
        </div>
      </body>
    </html>
  );
}
