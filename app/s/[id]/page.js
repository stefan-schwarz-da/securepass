import { getSecretStatus } from "../../../lib/store";
import RevealClient from "./RevealClient";
import Link from "next/link";

export default async function ViewSecretPage({ params }) {
  const { id } = await params;
  const status = await getSecretStatus(id);

  if (!status.exists) {
    return <Notice title="Link ungültig" text="Dieses Geheimnis existiert nicht (mehr)." />;
  }
  if (status.expired) {
    return <Notice title="Link abgelaufen" text="Die Gültigkeit dieses Links ist abgelaufen." />;
  }
  if (status.viewed) {
    return (
      <Notice
        title="Bereits abgerufen"
        text="Dieses Kennwort wurde schon einmal angezeigt und ist damit gelöscht."
      />
    );
  }

  return <RevealClient id={id} />;
}

function Notice({ title, text }) {
  return (
    <div className="rounded-2xl bg-white shadow-sm border border-slate-200 p-8 dark:bg-slate-800 dark:border-slate-700 text-center">
      <h1 className="text-2xl font-bold text-brand-gray">{title}</h1>
      <p className="mt-2 text-slate-600 dark:text-slate-300">{text}</p>
      <Link
        href="/"
        className="mt-6 inline-block text-sm text-brand-blue hover:underline"
      >
        ← Neues Kennwort übermitteln
      </Link>
    </div>
  );
}
