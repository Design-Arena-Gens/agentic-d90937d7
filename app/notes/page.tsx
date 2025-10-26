"use client";

import { useEffect, useMemo, useState } from "react";

type Note = {
  id: string;
  title: string;
  content: string;
  createdAt: number;
  updatedAt: number;
};

type Draft = { title: string; content: string };

function loadLocal(): Note[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem("notes:v1");
    return raw ? (JSON.parse(raw) as Note[]) : [];
  } catch {
    return [];
  }
}

function saveLocal(notes: Note[]) {
  try { localStorage.setItem("notes:v1", JSON.stringify(notes)); } catch {}
}

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [draft, setDraft] = useState<Draft>({ title: "", content: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const local = loadLocal();
    setNotes(local);
  }, []);

  useEffect(() => { saveLocal(notes); }, [notes]);

  const sorted = useMemo(() => [...notes].sort((a, b) => b.updatedAt - a.updatedAt), [notes]);

  async function create() {
    setLoading(true); setError(null);
    try {
      const res = await fetch("/api/notes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title: draft.title || "Untitled", content: draft.content || "" }) });
      const data = await res.json();
      const note: Note = data.note ?? {
        id: crypto.randomUUID(), title: draft.title || "Untitled", content: draft.content || "", createdAt: Date.now(), updatedAt: Date.now()
      };
      setNotes(prev => [{ ...note }, ...prev]);
      setDraft({ title: "", content: "" });
    } catch (e) {
      setError("Failed to create note");
    } finally { setLoading(false); }
  }

  async function update(id: string, changes: Partial<Draft>) {
    setLoading(true); setError(null);
    try {
      const res = await fetch(`/api/notes/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(changes) });
      const data = await res.json();
      const updated: Note | undefined = data.note;
      setNotes(prev => prev.map(n => n.id === id ? (updated ?? { ...n, ...changes, updatedAt: Date.now() }) : n));
      setEditingId(null);
    } catch {
      setError("Failed to update note");
    } finally { setLoading(false); }
  }

  async function remove(id: string) {
    setLoading(true); setError(null);
    try {
      await fetch(`/api/notes/${id}`, { method: "DELETE" });
      setNotes(prev => prev.filter(n => n.id !== id));
    } catch {
      setError("Failed to delete note");
    } finally { setLoading(false); }
  }

  return (
    <div>
      <div className="card">
        <h2>Add note</h2>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <input
            placeholder="Title"
            value={draft.title}
            onChange={(e) => setDraft(d => ({ ...d, title: e.target.value }))}
          />
          <textarea
            placeholder="Write something..."
            rows={4}
            value={draft.content}
            onChange={(e) => setDraft(d => ({ ...d, content: e.target.value }))}
          />
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button className="primary" onClick={create} disabled={loading}>Add</button>
            {loading && <span className="small">Saving...</span>}
            {error && <span className="small" style={{ color: "crimson" }}>{error}</span>}
          </div>
        </div>
      </div>

      <div>
        <h2>Your notes</h2>
        <div className="list">
          {sorted.length === 0 && <p className="small">No notes yet.</p>}
          {sorted.map((n) => (
            <div key={n.id} className="card">
              {editingId === n.id ? (
                <div style={{ display: "grid", gap: "0.5rem" }}>
                  <input defaultValue={n.title} onChange={(e) => setDraft(d => ({ ...d, title: e.target.value }))} />
                  <textarea rows={3} defaultValue={n.content} onChange={(e) => setDraft(d => ({ ...d, content: e.target.value }))} />
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button className="primary" onClick={() => update(n.id, draft)} disabled={loading}>Save</button>
                    <button onClick={() => setEditingId(null)} disabled={loading}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 style={{ marginTop: 0 }}>{n.title}</h3>
                  <p style={{ whiteSpace: "pre-wrap" }}>{n.content}</p>
                  <p className="small">Updated {new Date(n.updatedAt).toLocaleString()}</p>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button onClick={() => { setEditingId(n.id); setDraft({ title: n.title, content: n.content }); }}>Edit</button>
                    <button onClick={() => remove(n.id)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
