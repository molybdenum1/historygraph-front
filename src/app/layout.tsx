import type { Metadata } from "next";
import Link from "next/link";
import { ReactNode } from "react";
import "./globals.css";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "HistoryGraph AI",
  description: "Generate and curate historical knowledge graph drafts.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="min-h-screen">
            <header className="border-b border-line bg-white/85 backdrop-blur">
              <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                <Link href="/" className="text-lg font-semibold text-ink">
                  HistoryGraph AI
                </Link>
                <nav className="flex items-center gap-2 text-sm">
                  <Link
                    href="/"
                    className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
                  >
                    Generate
                  </Link>
                  <Link
                    href="/drafts"
                    className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
                  >
                    Drafts
                  </Link>
                  <Link
                    href="/graph"
                    className="rounded-md px-3 py-2 text-slate-700 hover:bg-slate-100"
                  >
                    Graph
                  </Link>
                </nav>
              </div>
            </header>
            <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
              {children}
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
