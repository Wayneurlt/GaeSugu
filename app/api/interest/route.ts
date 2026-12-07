import { NextResponse, type NextRequest } from "next/server";
import { sameOrigin } from "@/lib/admin/guard";
import { isCounty } from "@/lib/counties";
import { hasDatabase, saveInterest } from "@/lib/db";
import { getSite } from "@/lib/site";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[0-9 ()-]{7,20}$/;
const text = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** A "Register interest" form from a program page. */
export async function POST(request: NextRequest) {
  if (!sameOrigin(request)) return NextResponse.json({ error: "Please send the form from the program page." }, { status: 403 });
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return NextResponse.json({ error: "Nothing was sent." }, { status: 400 });

  // A field people never see: if it is filled in, a bot sent the form. Answer as if it worked.
  if (text(body.website)) return NextResponse.json({ ok: true });

  const { getProgram } = await getSite();
  const program = getProgram(text(body.program, 120));
  const entry = {
    program: program?.slug ?? "",
    contactName: text(body.contactName),
    email: text(body.email).toLowerCase(),
    phone: text(body.phone, 30),
    county: text(body.county, 60),
  };

  const errors: Record<string, string> = {};
  if (!program) errors.program = "This program could not be found.";
  if (entry.contactName.length < 2) errors.contactName = "Please enter a name.";
  if (!EMAIL.test(entry.email)) errors.email = "Please enter a valid email address.";
  if (!PHONE.test(entry.phone)) errors.phone = "Please enter a phone number, e.g. +254 712 345 678.";
  if (!isCounty(entry.county)) errors.county = "Please choose a county.";
  if (body.consent !== true) errors.consent = "Please tick the box to agree before sending.";
  if (Object.keys(errors).length) return NextResponse.json({ error: "Some fields need fixing.", errors }, { status: 422 });

  if (!hasDatabase()) {
    return NextResponse.json({ error: "Registrations are not switched on yet. Please try again later." }, { status: 503 });
  }
  try {
    await saveInterest(entry);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("[interest]", error instanceof Error ? error.message : error);
    return NextResponse.json({ error: "Something went wrong on our side. Please try again in a moment." }, { status: 500 });
  }
}
