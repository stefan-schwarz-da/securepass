import { listAudit, storageBackend } from "../../lib/store";

export const dynamic = "force-dynamic"; // immer frische Daten

const LABELS = {
  created: { text: "Erstellt", cls: "bg-brand-blue/10 text-brand-blue" },
  viewed: { text: "Abgerufen", cls: "bg-brand-green/10 text-brand-green" },
  expired: { text: "Abgelaufen", cls: "bg-brand-gray/10 text-brand-gray" },
};

export default async function AuditPage() {
  const rows = await listAudit();
  const backend = storageBackend();

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brand-blue">Audit-Log</h1>
        <span
          className={
            "text-xs px-2 py-1 rounded-full " +
            (backend === "supabase"
              ? "bg-brand-green/10 text-brand-green"
              : "bg-amber-100 text-amber-700")
          }
        >
          {backend === "supabase" ? "Supabase" : "In-Memory (Demo)"}
        </span>
      </div>
      <p className="mt-2 text-slate-600 dark:text-slate-300 text-sm">
        Nachvollziehbar: wann ein Geheimnis erstellt und wann es abgerufen wurde.
      </p>

      <div className="mt-6 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-700">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 text-left text-brand-gray dark:bg-slate-900/60 dark:text-slate-400">
            <tr>
              <th className="px-4 py-2 font-medium">Zeitpunkt</th>
              <th className="px-4 py-2 font-medium">Ereignis</th>
              <th className="px-4 py-2 font-medium">Secret-ID</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={3} className="px-4 py-6 text-center text-slate-400">
                  Noch keine Ereignisse.
                </td>
              </tr>
            )}
            {rows.map((r, i) => {
              const l = LABELS[r.event] || { text: r.event, cls: "bg-slate-100" };
              return (
                <tr key={i} className="border-t border-slate-100 dark:border-slate-700/60">
                  <td className="px-4 py-2 text-slate-600 dark:text-slate-300">
                    {new Date(r.at).toLocaleString("de-DE")}
                  </td>
                  <td className="px-4 py-2">
                    <span className={"px-2 py-0.5 rounded-full text-xs " + l.cls}>
                      {l.text}
                    </span>
                  </td>
                  <td className="px-4 py-2 font-mono text-xs text-slate-400">
                    {r.secret_id.slice(0, 8)}…
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
