import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import AddToTeamButton from "@/components/AddToTeamButton";
import { getPokemon } from "@/lib/pokeapi";

interface PokemonPageProps {
  params: Promise<{
    name: string;
  }>;
}

const TYPE_COLORS: Record<string, string> = {
  fire: "bg-orange-500",
  water: "bg-blue-500",
  grass: "bg-green-600",
  electric: "bg-yellow-500 !text-black",
  psychic: "bg-pink-500",
  ice: "bg-cyan-500 !text-black",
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

const STAT_LABELS: Record<string, string> = {
  hp: "HP",
  attack: "ATAQUE",
  defense: "DEFENSA",
  "special-attack": "AT. ESPECIAL",
  "special-defense": "DEF. ESPECIAL",
  speed: "VELOCIDAD",
};

// Metadatos dinámicos
export async function generateMetadata({
  params,
}: PokemonPageProps): Promise<Metadata> {
  const { name } = await params;

  const pokemon = await getPokemon(name);

  if (!pokemon) {
    return {
      title: "Pokémon no encontrado",
    };
  }

  const formattedName =
    pokemon.name.charAt(0).toUpperCase() +
    pokemon.name.slice(1);

  return {
    title: formattedName,
    description:
      `Descubre las estadísticas, tipos y características de ${formattedName}.`,
  };
}

// Página de detalle del Pokémon
export default async function PokemonDetailPage({
  params,
}: PokemonPageProps) {
  const { name } = await params;

  const pokemon = await getPokemon(name);

  if (!pokemon) {
    notFound();
  }

  const formattedName =
    pokemon.name.charAt(0).toUpperCase() +
    pokemon.name.slice(1);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-10">

      <Link
        href="/pokemon"
        className="inline-block text-sm font-bold text-slate-500 transition hover:text-red-400"
      >
        ← VOLVER A LA POKÉDEX
      </Link>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">

        <section className="relative flex min-h-[420px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#18263e] to-[#101827] p-10">

          <div className="absolute h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />

          <div className="relative">
            <Image
              src={pokemon.image}
              alt={`Imagen de ${formattedName}`}
              width={320}
              height={320}
              priority
              unoptimized
              className="object-contain drop-shadow-2xl"
            />
          </div>

          <div className="relative mt-5 flex flex-wrap justify-center gap-3">

            {pokemon.types.map((type) => (
              <span
                key={type}
                className={`rounded-full px-5 py-2 text-xs font-black uppercase tracking-widest text-white ${
                  TYPE_COLORS[type] ?? "bg-slate-600"
                }`}
              >
                {type}
              </span>
            ))}

          </div>

        </section>

        <section className="flex flex-col justify-center">

          <p className="text-xs font-black tracking-[0.35em] text-red-400">
            POKÉMON Nº {String(pokemon.id).padStart(3, "0")}
          </p>

          <h1 className="mt-4 text-5xl font-black capitalize text-white sm:text-7xl">
            {pokemon.name}
          </h1>

          <div className="mt-8 grid grid-cols-2 gap-4">

            <div className="rounded-2xl border border-white/10 bg-[#111c30] p-5">
              <p className="text-xs font-bold text-slate-500">
                ALTURA
              </p>

              <p className="mt-2 text-2xl font-black text-white">
                {(pokemon.height / 10).toFixed(1)} m
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111c30] p-5">
              <p className="text-xs font-bold text-slate-500">
                PESO
              </p>

              <p className="mt-2 text-2xl font-black text-white">
                {(pokemon.weight / 10).toFixed(1)} kg
              </p>
            </div>

          </div>

          <h2 className="mb-5 mt-10 text-xl font-black text-white">
            Estadísticas base
          </h2>

          <div className="space-y-5">

            {pokemon.stats.map((stat) => (
              <div key={stat.name}>

                <div className="mb-2 flex justify-between">

                  <span className="text-xs font-bold text-slate-400">
                    {STAT_LABELS[stat.name] ?? stat.name}
                  </span>

                  <span className="text-xs font-black text-white">
                    {stat.value}
                  </span>

                </div>

                <div className="h-2 overflow-hidden rounded-full bg-white/10">

                  <div
                    className="h-full rounded-full bg-red-500"
                    style={{
                      width: `${Math.min(
                        (stat.value / 150) * 100,
                        100
                      )}%`,
                    }}
                  />

                </div>

              </div>
            ))}

          </div>

          <div className="mt-10">
            <AddToTeamButton
              pokemon={{
                id: pokemon.id,
                name: pokemon.name,
                image: pokemon.image,
                types: pokemon.types,
              }}
            />
          </div>

        </section>

      </div>

    </main>
  );
}