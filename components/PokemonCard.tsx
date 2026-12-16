import Image from "next/image";
import Link from "next/link";

import type { PokemonSummary } from "@/lib/pokeapi";

const TYPE_COLORS: Record<string, string> = {
  fire: "bg-orange-500",
  water: "bg-blue-500",
  grass: "bg-green-600",
  electric: "bg-yellow-500 text-black",
  psychic: "bg-pink-500",
  ice: "bg-cyan-500 text-black",
  dragon: "bg-indigo-600",
  dark: "bg-slate-700",
  fairy: "bg-pink-400",
  normal: "bg-stone-500",
  fighting: "bg-red-700",
  flying: "bg-sky-500",
  poison: "bg-purple-600",
  ground: "bg-amber-700",
  rock: "bg-yellow-800",
  bug: "bg-lime-600",
  ghost: "bg-violet-800",
  steel: "bg-slate-500",
};

export default function PokemonCard({
  pokemon,
}: {
  pokemon: PokemonSummary;
}) {
  return (
    <Link
      href={`/pokemon/${pokemon.name}`}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111c30] p-5 transition duration-300 hover:-translate-y-2 hover:border-red-500/60 hover:bg-[#17243c]"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-red-500/5 blur-3xl" />

      <div className="relative flex items-center justify-between">

        <span className="text-xs font-black tracking-widest text-slate-500">
          #{String(pokemon.id).padStart(3, "0")}
        </span>

        <span className="text-[9px] font-bold tracking-widest text-slate-500">
          POKÉMON
        </span>

      </div>

      <div className="relative my-5 flex h-40 items-center justify-center">

        <Image
          src={pokemon.image}
          alt={`Imagen de ${pokemon.name}`}
          width={160}
          height={160}
          unoptimized
          className="object-contain drop-shadow-2xl transition duration-300 group-hover:scale-110"
        />

      </div>

      <h3 className="text-center text-xl font-black capitalize text-white">
        {pokemon.name}
      </h3>

      <div className="relative mt-3 flex justify-center gap-2">

        {pokemon.types.map((type) => (
          <span
            key={type}
            className={`rounded-full px-3 py-1 text-[10px] font-black uppercase text-white ${
              TYPE_COLORS[type] ?? "bg-slate-600"
            }`}
          >
            {type}
          </span>
        ))}

      </div>

      <p className="relative mt-4 text-center text-xs font-semibold tracking-widest text-slate-500">
        VER FICHA COMPLETA →
      </p>

    </Link>
  );
}