import Registrations from "@/components/admin/Registrations";
import { hasDatabase, listInterest } from "@/lib/db";
import { getSite } from "@/lib/site";

/** Everyone who has pressed "Register interest" on a program page. */
export default async function RegistrationsPage() {
  const { programs } = await getSite();
  const titles = Object.fromEntries(programs.map((p) => [p.slug, p.title]));
  if (!hasDatabase()) {
    return (
      <>
        <div className="a-head">
          <div className="a-head-text">
            <h1>Registrations</h1>
          </div>
        </div>
        <div className="a-notice error">Registrations are saved in the database. Set DATABASE_URL to collect them.</div>
      </>
    );
  }
  const rows = await listInterest();
  return <Registrations rows={rows.map((r) => ({ ...r, programTitle: titles[r.program] ?? r.program }))} />;
}
