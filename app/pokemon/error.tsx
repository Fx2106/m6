"use client";

interface ErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

export default function PokemonError({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-32 text-center">

      <p className="text-6xl">⚠️</p>

      <h2 className="mt-6 text-3xl font-black text-white">
        Error al cargar la Pokédex
      </h2>

      <p className="mt-4 text-sm text-slate-400">
        {error.message || "Ha ocurrido un error inesperado."}
      </p>

      <button
        onClick={() => reset()}
        className="mt-8 rounded-xl bg-red-500 px-7 py-3 font-bold text-white hover:bg-red-400"
      >
        REINTENTAR
      </button>

    </main>
  );
}