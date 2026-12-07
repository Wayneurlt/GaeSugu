import { NextResponse, type NextRequest } from "next/server";
import { failure, guard } from "@/lib/admin/guard";
import { deleteInterest, hasDatabase, listInterest } from "@/lib/db";

/** Quotes a value for a CSV cell; a leading = + - @ is neutralised so spreadsheets do not run it as a formula. */
const cell = (v: string) => `"${(/^[=+\-@]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

/** Every registration as a spreadsheet (CSV) download. */
export async function GET(request: NextRequest) {
  const denied = await guard(request);
  if (denied) return denied;
  if (!hasDatabase()) return NextResponse.json({ error: "Registrations need the database (DATABASE_URL)." }, { status: 409 });
  try {
    const rows = await listInterest();
    const lines = [
      ["Program", "Contact name", "Email", "Phone", "County", "Registered"].map(cell).join(","),
      ...rows.map((r) => [r.program, r.contactName, r.email, r.phone, r.county, r.createdAt].map(cell).join(",")),
    ];
    return new NextResponse("﻿" + lines.join("\r\n"), {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="gae-registrations-${new Date().toISOString().slice(0, 10)}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return failure(error);
  }
}

/** Deletes one registration: { id }. */
export async function DELETE(request: NextRequest) {
  const denied = await guard(request);
  if (denied) return denied;
  const body = (await request.json().catch(() => null)) as { id?: unknown } | null;
  if (typeof body?.id !== "string") return NextResponse.json({ error: "Nothing to delete." }, { status: 400 });
  try {
    await deleteInterest(body.id);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
