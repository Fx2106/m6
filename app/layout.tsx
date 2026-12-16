import type { Metadata } from "next";
import type { ReactNode } from "react";

import "./globals.css";
import SiteHeader from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: {
    default: "GameDex | Pokémon Database",
    template: "%s | GameDex",
  },

  description:
    "Explora Pokémon, consulta sus estadísticas y construye tu propio equipo en GameDex.",

  applicationName: "GameDex",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <SiteHeader />

        {children}

        <footer className="border-t border-white/10 py-8 text-center">
          <p className="text-xs font-semibold tracking-widest text-slate-600">
            GAMEDEX © 2026 · POWERED BY NEXT.JS
          </p>
        </footer>
      </body>
    </html>
  );
}