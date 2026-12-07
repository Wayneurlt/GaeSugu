"use client";

import { useState } from "react";
import type { InterestRow } from "@/lib/db";

type Row = InterestRow & { programTitle: string };

const when = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/** The list of program registrations, with a spreadsheet download and a delete button for each. */
export default function Registrations({ rows: initial }: { rows: Row[] }) {
  const [rows, setRows] = useState(initial);
  const [error, setError] = useState<string | null>(null);

  async function remove(row: Row) {
    if (!window.confirm(`Delete ${row.contactName}’s registration for ${row.programTitle}? This cannot be undone.`)) return;
    setError(null);
    const res = await fetch("/api/admin/registrations", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: row.id }),
    });
    if (res.ok) setRows((list) => list.filter((r) => r.id !== row.id));
    else setError(((await res.json().catch(() => null)) as { error?: string } | null)?.error ?? "Could not delete it.");
  }

  return (
    <>
      <div className="a-head">
        <div className="a-head-text">
          <h1>Registrations</h1>
          <span className="a-muted">
            {rows.length === 0
              ? "No one has registered interest yet."
              : `${rows.length} ${rows.length === 1 ? "family or school has" : "families and schools have"} registered interest.`}
          </span>
        </div>
        {rows.length > 0 && (
          <div className="a-head-actions">
            <a href="/api/admin/registrations" className="a-btn primary">
              Download spreadsheet
            </a>
          </div>
        )}
      </div>

      {error && <div className="a-notice error">{error}</div>}

      {rows.length > 0 && (
        <div className="a-table-wrap">
          <table className="a-table">
            <thead>
              <tr>
                <th>Program</th>
                <th>Contact</th>
                <th>Email</th>
                <th>Phone</th>
                <th>County</th>
                <th>Date</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>{r.programTitle}</td>
                  <td>{r.contactName}</td>
                  <td>
                    <a href={`mailto:${r.email}`}>{r.email}</a>
                  </td>
                  <td>
                    <a href={`tel:${r.phone.replace(/[^+0-9]/g, "")}`}>{r.phone}</a>
                  </td>
                  <td>{r.county}</td>
                  <td>{when(r.createdAt)}</td>
                  <td>
                    <button type="button" className="a-btn small danger" onClick={() => remove(r)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
