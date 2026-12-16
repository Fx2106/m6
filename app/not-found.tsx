import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">

      <p className="text-8xl font-black text-red-500">
        404
      </p>

      <h1 className="mt-5 text-3xl font-black text-white">
        Pokémon no encontrado
      </h1>

      <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
        Parece que esta criatura no existe en nuestra base de datos.
        Vuelve a la Pokédex y busca otro Pokémon.
      </p>

      <Link
        href="/pokemon"
        className="mt-8 rounded-xl bg-red-500 px-7 py-4 font-black text-white hover:bg-red-400"
      >
        VOLVER A LA POKÉDEX
      </Link>

    </main>
  );
}