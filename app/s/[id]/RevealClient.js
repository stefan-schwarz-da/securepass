"use client";

import { useState } from "react";
import Link from "next/link";
import { revealSecretAction } from "../../actions";

export default function RevealClient({ id }) {
  const [state, setState] = useState("idle"); // idle | loading | revealed | error
  const [secret, setSecret] = useState("");
  const [reason, setReason] = useState(null);
  const [copied, setCopied] = useState(false);

  async function reveal() {
    setState("loading");
    const res = await revealSecretAction(id);
    if (res.ok) {
      setSecret(res.content);
      setState("revealed");
    } else {
      setReason(res.reason);
      setState("error");
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(secret);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  if (state === "revealed") {
    return (
      <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-brand-green">Dein Kennwort</h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Dieser Link ist jetzt verbraucht — nach dem Verlassen der Seite ist das
          Kennwort nicht mehr abrufbar.
        </p>
        <div className="mt-4 flex gap-2">
          <pre className="flex-1 whitespace-pre-wrap break-words rounded-lg border border-slate-300 bg-slate-50 px-4 py-3 text-sm font-mono dark:bg-slate-900 dark:border-slate-600 dark:text-slate-100">
            {secret}
          </pre>
          <button
            onClick={copy}
            className="rounded-lg bg-brand-blue px-4 py-2 text-sm font-medium text-white hover:bg-brand-blue-dark self-start"
          >
            {copied ? "Kopiert!" : "Kopieren"}
          </button>
        </div>
      </div>
    );
  }

  if (state === "error") {
    const msg =
      reason === "already_viewed"
        ? "Dieses Kennwort wurde inzwischen schon abgerufen."
        : reason === "expired"
        ? "Der Link ist abgelaufen."
        : "Der Link ist ungültig.";
    return (
      <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700 text-center">
        <h1 className="text-2xl font-bold text-brand-gray">Nicht mehr verfügbar</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{msg}</p>
        <Link href="/" className="mt-6 inline-block text-sm text-brand-blue hover:underline">
          ← Zur Startseite
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700 text-center">
      <h1 className="text-2xl font-bold text-brand-blue">Kennwort für dich bereit</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">
        Es wird <strong>nur einmal</strong> angezeigt und danach unwiderruflich
        gelöscht. Bereit?
      </p>
      <button
        onClick={reveal}
        disabled={state === "loading"}
        className="mt-6 rounded-lg bg-brand-orange px-6 py-3 font-semibold text-white hover:brightness-95 disabled:opacity-60"
      >
        {state === "loading" ? "Lade…" : "Kennwort jetzt anzeigen"}
      </button>
    </div>
  );
}
