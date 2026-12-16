"use client";

interface GlobalErrorProps {
  error: Error & {
    digest?: string;
  };

  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  return (
    <html lang="es">
      <body className="bg-[#080d18] text-white">

        <main className="flex min-h-screen flex-col items-center justify-center px-6 text-center">

          <h1 className="text-5xl font-black text-red-500">
            GAME OVER
          </h1>

          <p className="mt-5 text-slate-400">
            Ha ocurrido un error en la aplicación.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            {error.message}
          </p>

          <button
            onClick={() => reset()}
            className="mt-8 rounded-xl bg-red-500 px-7 py-3 font-bold hover:bg-red-400"
          >
            REINTENTAR
          </button>

        </main>

      </body>
    </html>
  );
}