"use client";

interface ErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

export default function AppError({
  error,
  reset,
}: ErrorProps) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <h1 className="text-5xl font-black text-red-500">
        GAME OVER
      </h1>

      <p className="mt-5 text-slate-400">
        Algo ha salido mal al cargar la aplicación.
      </p>

      <p className="mt-2 text-sm text-slate-500">
        {error.message}
      </p>

      <button
        onClick={() => reset()}
        className="mt-8 rounded-xl bg-red-500 px-7 py-3 font-bold text-white hover:bg-red-400"
      >
        VOLVER A INTENTAR
      </button>

    </main>
  );
}