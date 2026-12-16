import type { Metadata } from "next";
import Link from "next/link";

import PokemonGrid from "@/components/PokemonGrid";

import {
  getPokemonPage,
  searchPokemonPage,
} from "@/lib/pokeapi";

export const metadata: Metadata = {
  title: "Pokédex",
  description: "Busca y explora nuestro catálogo de Pokémon.",
};

interface PokemonPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

const PAGE_SIZE = 24;

export default async function PokemonPage({
  searchParams,
}: PokemonPageProps) {

  const params = await searchParams;

  const query = (params.q ?? "").trim().toLowerCase();

  const requestedPage = Number(params.page ?? 1);

  const currentPage =
    Number.isSafeInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const offset = (currentPage - 1) * PAGE_SIZE;

  const result = query
    ? await searchPokemonPage(query, PAGE_SIZE, offset)
    : await getPokemonPage(PAGE_SIZE, offset);

  const totalPages = Math.max(
    1,
    Math.ceil(result.total / PAGE_SIZE)
  );

  const paginationUrl = (page: number) => {
    const search = new URLSearchParams();

    if (query) {
      search.set("q", query);
    }

    search.set("page", String(page));

    return `/pokemon?${search.toString()}`;
  };

  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-12">

      <div className="mb-10">

        <p className="text-xs font-black tracking-[0.3em] text-red-400">
          THE DATABASE
        </p>

        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Pokédex
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
          Busca Pokémon por nombre y descubre sus tipos,
          estadísticas y características.
        </p>

      </div>

      <form
        action="/pokemon"
        method="GET"
        className="mb-10 flex flex-col gap-3 sm:flex-row"
      >

        <input
          type="search"
          name="q"
          defaultValue={query}
          placeholder="Busca un Pokémon..."
          aria-label="Buscar Pokémon por nombre"
          className="min-w-0 flex-1 rounded-xl border border-white/10 bg-[#111c30] px-5 py-4 text-white outline-none placeholder:text-slate-500 focus:border-red-500"
        />

        <button
          type="submit"
          className="rounded-xl bg-red-500 px-7 py-4 text-sm font-black text-white transition hover:bg-red-400"
        >
          BUSCAR
        </button>

        {query && (
          <Link
            href="/pokemon"
            className="rounded-xl border border-white/10 px-6 py-4 text-center text-sm font-bold text-slate-300 hover:bg-white/10"
          >
            LIMPIAR
          </Link>
        )}

      </form>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">

        <p className="text-xs font-bold tracking-widest text-slate-500">
          {result.total} RESULTADOS
        </p>

        {!query && (
          <p className="text-xs text-slate-500">
            Página {currentPage} de {totalPages}
          </p>
        )}

      </div>

      {result.pokemon.length > 0 ? (
        <PokemonGrid pokemon={result.pokemon} />
      ) : (
        <div className="rounded-3xl border border-dashed border-white/20 py-20 text-center">

          <p className="text-5xl">🔎</p>

          <h2 className="mt-5 text-xl font-black text-white">
            No encontramos Pokémon
          </h2>

          <p className="mt-3 text-sm text-slate-400">
            Prueba con otro nombre.
          </p>

        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="Paginación"
          className="mt-12 flex items-center justify-center gap-5"
        >

          {currentPage > 1 && (
            <Link
              href={paginationUrl(currentPage - 1)}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              ← ANTERIOR
            </Link>
          )}

          <span className="text-sm font-bold text-slate-400">
            {currentPage} / {totalPages}
          </span>

          {currentPage < totalPages && (
            <Link
              href={paginationUrl(currentPage + 1)}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/10"
            >
              SIGUIENTE →
            </Link>
          )}

        </nav>
      )}

    </main>
  );
}