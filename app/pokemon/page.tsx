import type { Metadata } from "next";

import PokemonGrid from "@/components/PokemonGrid";
import { getPokemonList } from "@/lib/pokeapi";

export const metadata: Metadata = {
  title: "Pokédex",
  description: "Explora nuestro catálogo de Pokémon.",
};

export default async function PokemonPage() {
  const pokemon = await getPokemonList(24);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-12">

      <div className="mb-12">

        <p className="text-xs font-black tracking-[0.3em] text-red-400">
          THE DATABASE
        </p>

        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Pokédex
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
          Consulta nuestra colección de Pokémon y selecciona cualquiera
          para descubrir sus estadísticas, habilidades y características.
        </p>

        <div className="mt-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-slate-400">
          MOSTRANDO {pokemon.length} RESULTADOS
        </div>

      </div>

      <PokemonGrid pokemon={pokemon} />

      <p className="mt-10 text-center text-xs text-slate-600">
        Datos obtenidos mediante PokeAPI.
      </p>

    </main>
  );
}