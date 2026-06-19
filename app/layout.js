import "./globals.css";
import Link from "next/link";
import ThemeToggle from "../components/ThemeToggle";

// Setzt die Theme-Klasse VOR dem ersten Paint, damit nichts aufblitzt.
const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export const metadata = {
  title: "SecurePass — Kennwörter sicher übermitteln",
  description: "Einmal-Link zum sicheren Übermitteln von Kennwörtern an Kunden — PC-Mentor",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen flex flex-col">
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/80">
          <div className="mx-auto max-w-3xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              {/* Helles Logo auf dunklem Grund leicht anheben */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/pc-mentor-logo.png"
                alt="PC-Mentor"
                className="h-9 w-auto dark:rounded dark:bg-white/90 dark:px-1.5 dark:py-0.5"
              />
              <span className="hidden sm:inline text-sm font-semibold text-brand-blue dark:text-brand-orange">
                SecurePass
              </span>
            </Link>
            <nav className="flex items-center gap-4 text-sm">
              <Link
                href="/"
                className="text-slate-600 hover:text-brand-blue dark:text-slate-300 dark:hover:text-brand-orange"
              >
                Neu
              </Link>
              <Link
                href="/audit"
                className="text-slate-600 hover:text-brand-blue dark:text-slate-300 dark:hover:text-brand-orange"
              >
                Audit-Log
              </Link>
              <ThemeToggle />
            </nav>
          </div>
        </header>

        <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-10">{children}</main>

        <footer className="border-t border-slate-200 py-6 text-center text-xs text-brand-gray dark:border-slate-800 dark:text-slate-500">
          PC-Mentor GmbH · IT für Unternehmen ·{" "}
          <span className="text-slate-400 dark:text-slate-600">
            Prototyp — noch ohne E2E-Verschlüsselung
          </span>
        </footer>
      </body>
    </html>
  );
}
