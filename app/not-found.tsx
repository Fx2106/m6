import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-8xl font-black text-red-500">404</p>

      <h1 className="mt-5 text-3xl font-black text-white">
        Página no encontrada
      </h1>

      <p className="mt-4 text-slate-400">
        La dirección que buscas no existe.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-xl bg-red-500 px-7 py-4 font-black text-white hover:bg-red-400"
      >
        VOLVER AL INICIO
      </Link>
    </main>
  );
}