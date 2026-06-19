# SecurePass — Kennwörter sicher übermitteln

Schlanker Prototyp (Next.js + Supabase) zum sicheren Übermitteln von Kennwörtern
an Kunden per **Einmal-Link**. Branding nach PC-Mentor.

## Was es kann
- **Einmal-Link (One-Time-Secret):** Kennwort eingeben → Link erhalten → beim
  ersten Öffnen wird es angezeigt und sofort gelöscht.
- **Ablaufzeit:** 1 h / 24 h / 7 Tage / kein Ablauf.
- **QR-Code** zum Teilen.
- **Audit-Log:** wann erstellt / abgerufen / abgelaufen.

## Schnellstart (Demo)
```bash
npm install
npm run dev      # http://localhost:3000
```
Ohne Supabase-Zugangsdaten läuft die App im **In-Memory-Modus** — ideal für die
Demo. Daten leben dann nur, solange der Dev-Server läuft.

## Mit Supabase
1. Supabase-Projekt anlegen.
2. `supabase/schema.sql` im SQL-Editor ausführen.
3. `.env.local` aus `.env.local.example` erstellen und `SUPABASE_URL` +
   `SUPABASE_SERVICE_ROLE_KEY` setzen.
4. App neu starten → schaltet automatisch auf Supabase um (Badge im Audit-Log).

## Deployment (Coolify)
- `next.config.mjs` nutzt `output: "standalone"`.
- `Dockerfile` ist enthalten → in Coolify als Docker-Anwendung deployen.
- Env-Variablen `SUPABASE_URL` und `SUPABASE_SERVICE_ROLE_KEY` in Coolify setzen.

## ⚠️ Bewusst noch offen (TODOs)
- **End-to-End-Verschlüsselung:** Aktuell wird der Inhalt nur base64-kodiert in
  der DB gespeichert (kein echter Schutz). Vor Produktivbetrieb: Verschlüsselung
  im Browser, Schlüssel im Link-Fragment (`#`), Server sieht nur das Chiffrat.
- **E-Mail-Versand** des Links an die Kundenadresse.
