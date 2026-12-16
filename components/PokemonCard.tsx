import Image from "next/image";
import Link from "next/link";

import type { PokemonSummary } from "@/lib/pokeapi";

interface PokemonCardProps {
  pokemon: PokemonSummary;
}

export default function PokemonCard({
  pokemon,
}: PokemonCardProps) {
  return (
    <Link
      href={`/pokemon/${pokemon.name}`}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#111c30] p-5 transition duration-300 hover:-translate-y-2 hover:border-red-500/60 hover:bg-[#17243c]"
    >
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-red-500/5 blur-3xl transition group-hover:bg-red-500/15" />

      <div className="relative flex items-center justify-between">

        <span className="text-xs font-black tracking-widest text-slate-500">
          #{String(pokemon.id).padStart(3, "0")}
        </span>

        <span className="rounded-full border border-white/10 px-3 py-1 text-[9px] font-bold tracking-widest text-slate-500">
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

      <div className="relative">
        <h3 className="text-center text-xl font-black capitalize text-white">
          {pokemon.name}
        </h3>

        <p className="mt-2 text-center text-xs font-semibold tracking-widest text-slate-500">
          VER FICHA COMPLETA →
        </p>
      </div>
    </Link>
  );
}