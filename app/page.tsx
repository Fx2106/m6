import Link from "next/link";

import PokemonGrid from "@/components/PokemonGrid";
import { getPokemonList } from "@/lib/pokeapi";

export default async function HomePage() {
  const pokemon = await getPokemonList(12);

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24">

      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#19243b] to-[#0c1424] px-8 py-20 sm:px-16">

        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-red-500/10 blur-3xl" />

        <div className="relative max-w-2xl">

          <p className="text-xs font-black tracking-[0.4em] text-red-400">
            THE ULTIMATE POKÉMON DATABASE
          </p>

          <h1 className="mt-6 text-5xl font-black leading-tight text-white sm:text-7xl">
            BUILD YOUR
            <br />
            <span className="text-red-500">LEGENDARY</span>
            <br />
            TEAM.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
            Explora el universo Pokémon, descubre sus habilidades,
            consulta sus estadísticas y crea el equipo definitivo.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">

            <Link
              href="/pokemon"
              className="rounded-xl bg-red-500 px-7 py-4 text-sm font-black text-white transition hover:bg-red-400"
            >
              EXPLORAR POKÉDEX →
            </Link>

            <Link
              href="/team"
              className="rounded-xl border border-white/20 px-7 py-4 text-sm font-black text-white transition hover:bg-white/10"
            >
              MI EQUIPO
            </Link>

          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 right-5 hidden text-[220px] font-black leading-none text-white/[0.03] lg:block">
          P
        </div>

      </section>

      <section className="mt-20">

        <div className="mb-9 flex flex-wrap items-end justify-between gap-4">

          <div>
            <p className="text-xs font-black tracking-[0.3em] text-red-400">
              DISCOVER
            </p>

            <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">
              Pokémon destacados
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Empieza a descubrir las criaturas de nuestra base de datos.
            </p>
          </div>

          <Link
            href="/pokemon"
            className="text-sm font-bold text-red-400 hover:text-red-300"
          >
            VER TODOS →
          </Link>

        </div>

        <PokemonGrid pokemon={pokemon} />

      </section>

    </main>
  );
}