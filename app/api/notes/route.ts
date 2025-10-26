import { NextResponse } from "next/server";
import { createNote, listNotes } from "@/lib/notesStore";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({ notes: listNotes() });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const title = (body?.title ?? "Untitled").toString();
  const content = (body?.content ?? "").toString();
  const note = createNote({ title, content });
  return NextResponse.json({ note }, { status: 201 });
}
