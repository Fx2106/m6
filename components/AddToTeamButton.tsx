"use client";

import { useState } from "react";

import type { TeamPokemon } from "@/lib/pokeapi";

interface AddToTeamButtonProps {
  pokemon: TeamPokemon;
}

export default function AddToTeamButton({
  pokemon,
}: AddToTeamButtonProps) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleAdd() {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/team", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: pokemon.name,
        }),
      });

      const data = await response.json();

      setMessage(
        data.message ??
        data.error ??
        "No se pudo añadir el Pokémon."
      );

    } catch {
      setMessage("Error de conexión con el servidor.");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleAdd}
        disabled={loading}
        className="w-full rounded-xl bg-red-500 px-6 py-4 font-black text-white transition hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "AÑADIENDO..." : "+ AÑADIR A MI EQUIPO"}
      </button>

      {message && (
        <p
          role="status"
          className="mt-3 text-center text-sm text-slate-300"
        >
          {message}
        </p>
      )}
    </div>
  );
}