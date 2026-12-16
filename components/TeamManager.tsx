"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import type { TeamPokemon } from "@/lib/pokeapi";

interface TeamManagerProps {
  initialTeam: TeamPokemon[];
}

interface TeamResponse {
  team?: TeamPokemon[];
  error?: string;
  message?: string;
}

export default function TeamManager({
  initialTeam,
}: TeamManagerProps) {

  const [team, setTeam] = useState<TeamPokemon[]>(initialTeam);
  const [message, setMessage] = useState("");

  async function removePokemon(name: string) {
    setMessage("");

    try {
      const response = await fetch(
        `/api/team?name=${encodeURIComponent(name)}`,
        {
          method: "DELETE",
        }
      );

      const data: TeamResponse = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ?? "No se pudo eliminar"
        );
      }

      setTeam(data.team ?? []);
      setMessage(data.message ?? "Pokémon eliminado.");

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Error al eliminar Pokémon."
      );
    }
  }

  return (
    <div>

      {message && (
        <p
          role="status"
          className="mb-5 text-sm text-slate-300"
        >
          {message}
        </p>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {team.map((pokemon) => (
          <div
            key={pokemon.id}
            className="flex items-center gap-4 rounded-2xl border border-white/10 bg-[#111c30] p-4"
          >

            <Image
              src={pokemon.image}
              alt={pokemon.name}
              width={85}
              height={85}
              unoptimized
            />

            <div className="min-w-0 flex-1">

              <Link
                href={`/pokemon/${pokemon.name}`}
                className="font-black capitalize text-white hover:text-red-400"
              >
                {pokemon.name}
              </Link>

              <p className="mt-1 text-xs text-slate-500">
                Nº {String(pokemon.id).padStart(3, "0")}
              </p>

              <div className="mt-2 flex flex-wrap gap-1">
                {pokemon.types.map((type) => (
                  <span
                    key={type}
                    className="rounded-full bg-white/10 px-2 py-1 text-[10px] capitalize text-slate-300"
                  >
                    {type}
                  </span>
                ))}
              </div>

              <button
                onClick={() => removePokemon(pokemon.name)}
                className="mt-3 text-xs font-bold text-red-400 hover:text-red-300"
              >
                ELIMINAR
              </button>

            </div>

          </div>
        ))}

      </div>

      {team.length === 0 && (
        <div className="rounded-3xl border border-dashed border-white/20 bg-[#111c30]/50 px-6 py-16 text-center">

          <p className="text-5xl">⚪</p>

          <h3 className="mt-5 text-xl font-black text-white">
            Tu equipo está vacío
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            Explora la Pokédex y añade tus primeros Pokémon.
          </p>

          <Link
            href="/pokemon"
            className="mt-6 inline-block rounded-xl bg-red-500 px-6 py-3 font-bold text-white hover:bg-red-400"
          >
            EXPLORAR POKÉMON
          </Link>

        </div>
      )}

      <p className="mt-6 text-right text-xs font-bold tracking-widest text-slate-500">
        {team.length} / 6 POKÉMON
      </p>

    </div>
  );
}