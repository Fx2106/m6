import type { Metadata } from "next";

import TeamManager from "@/components/TeamManager";
import { getTeam } from "@/lib/team-store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mi equipo",
  description: "Gestiona tu equipo de seis Pokémon.",
};

export default function TeamPage() {
  // El servidor obtiene el equipo antes de renderizar
  const initialTeam = getTeam();

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-16">

      <div className="mb-12">

        <p className="text-xs font-black tracking-[0.3em] text-red-400">
          YOUR COLLECTION
        </p>

        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Mi equipo
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
          Consulta los Pokémon seleccionados, elimina integrantes
          y construye tu equipo definitivo.
        </p>

      </div>

      <TeamManager initialTeam={initialTeam} />

    </main>
  );
}