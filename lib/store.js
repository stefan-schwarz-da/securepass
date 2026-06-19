import { randomUUID } from "crypto";
import { getSupabase } from "./supabase.js";

// ---------------------------------------------------------------------------
// Storage-Abstraktion.
//
// Ist Supabase per .env konfiguriert, wird Supabase genutzt.
// Andernfalls greift ein In-Memory-Store, damit der Prototyp in der Demo
// auch ohne Datenbank sofort läuft. Sobald die .env gefüllt ist, schaltet
// die App automatisch auf Supabase um.
//
// TODO (vor Produktivbetrieb): echte E2E-Verschlüsselung. Aktuell wird der
// Inhalt im Klartext bzw. base64 gespeichert — siehe README.
// ---------------------------------------------------------------------------

// In-Memory-Fallback (überlebt nur, solange der Dev-Server läuft).
//
// Wichtig: an globalThis hängen. Next.js bündelt jede Route separat, dadurch
// hätte eine modul-globale Variable pro Route eine eigene Kopie — Schreiben
// (Server-Action) und Lesen (Anzeige-Seite) würden auf verschiedene Maps
// treffen. globalThis ist pro Node-Prozess eindeutig und wird geteilt.
const mem = (globalThis.__securepassMem ||= {
  secrets: new Map(), // id -> { id, content, expires_at, viewed_at, created_at }
  audit: [], // { secret_id, event, at }
});

function isExpired(row) {
  return row.expires_at && new Date(row.expires_at) < new Date();
}

export async function createSecret({ content, expiresAt }) {
  const id = randomUUID();
  const now = new Date().toISOString();
  // TODO: hier später clientseitig verschlüsseltes Chiffrat statt Klartext.
  const stored = Buffer.from(content, "utf8").toString("base64");

  const sb = getSupabase();
  if (sb) {
    const { error } = await sb.from("secrets").insert({
      id,
      content: stored,
      expires_at: expiresAt || null,
      created_at: now,
    });
    if (error) throw new Error(error.message);
    await logEvent(id, "created");
    return { id };
  }

  mem.secrets.set(id, {
    id,
    content: stored,
    expires_at: expiresAt || null,
    viewed_at: null,
    created_at: now,
  });
  await logEvent(id, "created");
  return { id };
}

// Liefert nur Metadaten, ohne das Geheimnis zu verbrauchen.
export async function getSecretStatus(id) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("secrets")
      .select("id, expires_at, viewed_at")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return { exists: false };
    return {
      exists: true,
      viewed: Boolean(data.viewed_at),
      expired: isExpired(data),
    };
  }

  const row = mem.secrets.get(id);
  if (!row) return { exists: false };
  return { exists: true, viewed: Boolean(row.viewed_at), expired: isExpired(row) };
}

// Zeigt das Geheimnis EINMALIG an und verbraucht es danach.
export async function revealSecret(id) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("secrets")
      .select("id, content, expires_at, viewed_at")
      .eq("id", id)
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return { ok: false, reason: "not_found" };
    if (isExpired(data)) {
      await logEvent(id, "expired");
      return { ok: false, reason: "expired" };
    }
    if (data.viewed_at) return { ok: false, reason: "already_viewed" };

    // Verbrauchen: Inhalt löschen, viewed_at setzen (Zeile bleibt fürs Audit).
    const { error: upErr } = await sb
      .from("secrets")
      .update({ content: null, viewed_at: new Date().toISOString() })
      .eq("id", id)
      .is("viewed_at", null); // schützt vor Doppelabruf (Race)
    if (upErr) throw new Error(upErr.message);

    await logEvent(id, "viewed");
    return { ok: true, content: Buffer.from(data.content, "base64").toString("utf8") };
  }

  const row = mem.secrets.get(id);
  if (!row) return { ok: false, reason: "not_found" };
  if (isExpired(row)) {
    await logEvent(id, "expired");
    return { ok: false, reason: "expired" };
  }
  if (row.viewed_at) return { ok: false, reason: "already_viewed" };
  const content = Buffer.from(row.content, "base64").toString("utf8");
  row.viewed_at = new Date().toISOString();
  row.content = null;
  await logEvent(id, "viewed");
  return { ok: true, content };
}

async function logEvent(secretId, event) {
  const at = new Date().toISOString();
  const sb = getSupabase();
  if (sb) {
    await sb.from("audit_log").insert({ secret_id: secretId, event, at });
    return;
  }
  mem.audit.unshift({ secret_id: secretId, event, at });
}

export async function listAudit(limit = 50) {
  const sb = getSupabase();
  if (sb) {
    const { data, error } = await sb
      .from("audit_log")
      .select("secret_id, event, at")
      .order("at", { ascending: false })
      .limit(limit);
    if (error) throw new Error(error.message);
    return data || [];
  }
  return mem.audit.slice(0, limit);
}

export function storageBackend() {
  return getSupabase() ? "supabase" : "memory";
}
