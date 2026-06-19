import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "SecurePass — Kennwörter sicher übermitteln",
  description: "Einmal-Link zum sicheren Übermitteln von Kennwörtern an Kunden — PC-Mentor",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/pc-mentor-logo.png" alt="PC-Mentor" className="h-9 w-auto" />
              <span className="hidden sm:inline text-sm font-semibold text-brand-blue">
                SecurePass
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link href="/" className="text-slate-600 hover:text-brand-blue">
                Neu
              </Link>
              <Link href="/audit" className="text-slate-600 hover:text-brand-blue">
                Audit-Log
              </Link>
            </nav>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-10">{children}</main>

        <footer className="border-t border-slate-200 py-6 text-center text-xs text-brand-gray">
          PC-Mentor GmbH · IT für Unternehmen ·{" "}
          <span className="text-slate-400">Prototyp — noch ohne E2E-Verschlüsselung</span>
        </footer>
      </body>
    </html>
  );
}
