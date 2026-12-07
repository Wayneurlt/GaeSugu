"use client";

import Link from "next/link";
import { useState } from "react";

type Labels = {
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  countyLabel: string;
  consentText: string;
  consentLinkText: string;
  button: string;
  thanks: string;
};

type Field = "contactName" | "email" | "phone" | "county" | "consent";

/** "Register interest" for one program: a parent, guardian or school contact leaves their details. */
export default function InterestForm({ program, labels, counties }: { program: string; labels: Labels; counties: string[] }) {
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<Field, string>>>({});

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setState("sending");
    setError(null);
    setFieldErrors({});
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          program,
          contactName: form.get("contactName"),
          email: form.get("email"),
          phone: form.get("phone"),
          county: form.get("county"),
          consent: form.get("consent") === "on",
          website: form.get("website"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: Partial<Record<Field, string>> };
      if (res.ok) {
        setState("done");
        return;
      }
      setFieldErrors(data.errors ?? {});
      setError(data.error ?? "Something went wrong. Please try again.");
    } catch {
      setError("Could not send the form. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "done") {
    return (
      <p className="interest__done" role="status">
        {labels.thanks}
      </p>
    );
  }

  const fieldError = (name: Field) =>
    fieldErrors[name] ? (
      <span className="field__error" id={`${name}-error`}>
        {fieldErrors[name]}
      </span>
    ) : null;
  const described = (name: Field) => (fieldErrors[name] ? { "aria-invalid": true, "aria-describedby": `${name}-error` } : {});

  return (
    <form className="notebook interest__form" onSubmit={submit}>
      <label className="field">
        {labels.nameLabel}
        <input type="text" name="contactName" autoComplete="name" required maxLength={200} {...described("contactName")} />
        {fieldError("contactName")}
      </label>
      <label className="field">
        {labels.emailLabel}
        <input type="email" name="email" autoComplete="email" required maxLength={200} {...described("email")} />
        {fieldError("email")}
      </label>
      <label className="field">
        {labels.phoneLabel}
        <input type="tel" name="phone" autoComplete="tel" required placeholder="+254 712 345 678" maxLength={30} {...described("phone")} />
        {fieldError("phone")}
      </label>
      <label className="field">
        {labels.countyLabel}
        <select name="county" required defaultValue="" {...described("county")}>
          <option value="" disabled>
            Choose a county
          </option>
          {counties.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
        {fieldError("county")}
      </label>

      {/* Hidden from people; bots that fill in every field give themselves away. */}
      <label className="interest__trap" aria-hidden="true">
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>

      <label className="consent">
        <input type="checkbox" name="consent" required {...described("consent")} />
        <span>
          {labels.consentText}{" "}
          <Link href="/privacy" target="_blank">
            {labels.consentLinkText}
          </Link>
          .
        </span>
      </label>
      {fieldError("consent")}

      {error && (
        <p className="field__error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn--solid" disabled={state === "sending"} style={{ alignSelf: "flex-start" }}>
        {state === "sending" ? "Sending…" : labels.button}
      </button>
    </form>
  );
}
