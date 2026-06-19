"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { createSecretAction } from "./actions";

export default function CreatePage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { url, qr }
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  async function onSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const form = new FormData(e.currentTarget);
      const res = await createSecretAction(form);
      if (res.error) {
        setError(res.error);
        return;
      }
      const url = `${window.location.origin}/s/${res.id}`;
      const qr = await QRCode.toDataURL(url, { width: 220, margin: 1 });
      setResult({ url, qr });
    } catch (err) {
      setError("Fehler beim Erstellen: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(result.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  if (result) {
    return (
      <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-brand-blue">Link erstellt ✅</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Dieser Link funktioniert <strong>genau einmal</strong>. Danach wird das
          Kennwort gelöscht.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row gap-6 items-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.qr}
            alt="QR-Code zum Link"
            className="rounded-lg border border-slate-200"
          />
          <div className="flex-1 w-full">
            <label className="text-xs font-medium text-brand-gray">Link</label>
            <div className="mt-1 flex gap-2">
              <input
                readOnly
                value={result.url}
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm bg-slate-50 dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100"
              />
              <button
                onClick={copy}
                className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:bg-brand-blue-dark"
              >
                {copied ? "Kopiert!" : "Kopieren"}
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              QR-Code z. B. dem Kunden zeigen oder den Link weitergeben.
            </p>
          </div>
        </div>

        <button
          onClick={() => setResult(null)}
          className="mt-8 text-sm text-brand-blue hover:underline"
        >
          ← Weiteres Kennwort übermitteln
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700">
      <h1 className="text-2xl font-bold text-brand-blue">
        Kennwort sicher übermitteln
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Erzeuge einen Einmal-Link für deinen Kunden. Das Kennwort lässt sich genau
        einmal abrufen und wird danach automatisch gelöscht.
      </p>

      <form onSubmit={onSubmit} className="mt-6 space-y-5">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Kennwort / Geheimnis
          </label>
          <textarea
            name="content"
            rows={3}
            autoFocus
            placeholder="z. B. das WLAN-Passwort oder die Zugangsdaten…"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100 dark:placeholder:text-slate-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
            Gültigkeit
          </label>
          <select
            name="expiresHours"
            defaultValue="24"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-blue outline-none dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100"
          >
            <option value="1">1 Stunde</option>
            <option value="24">24 Stunden</option>
            <option value="168">7 Tage</option>
            <option value="0">Kein Ablauf (nur Einmal-Abruf)</option>
          </select>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-brand-orange px-4 py-3 font-semibold text-white hover:brightness-95 disabled:opacity-60"
        >
          {loading ? "Erstelle Link…" : "Einmal-Link erzeugen"}
        </button>
      </form>
    </div>
  );
}
