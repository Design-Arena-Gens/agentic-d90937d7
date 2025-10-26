import { NextResponse } from "next/server";
import { deleteNote, getNote, updateNote } from "@/lib/notesStore";

export const dynamic = "force-dynamic";

type Params = { params: { id: string } };

export async function GET(_: Request, { params }: Params) {
  const note = getNote(params.id);
  if (!note) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ note });
}

export async function PUT(request: Request, { params }: Params) {
  const body = await request.json().catch(() => ({}));
  const updated = updateNote(params.id, { title: body?.title, content: body?.content });
  if (!updated) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ note: updated });
}

export async function DELETE(_: Request, { params }: Params) {
  const ok = deleteNote(params.id);
  if (!ok) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
