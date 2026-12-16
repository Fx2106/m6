import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080d18]/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500 text-xl font-black text-white">
            G
          </div>

          <div>
            <p className="text-xl font-black tracking-tight text-white">
              GAME<span className="text-red-500">DEX</span>
            </p>

            <p className="text-[9px] font-bold tracking-[0.3em] text-slate-500">
              YOUR POKÉMON DATABASE
            </p>
          </div>
        </Link>

        <nav className="flex items-center gap-3 sm:gap-7">
          <Link
            href="/"
            className="text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            Inicio
          </Link>

          <Link
            href="/pokemon"
            className="text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            Pokédex
          </Link>

          <Link
            href="/team"
            className="rounded-xl bg-red-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-red-400"
          >
            Mi equipo
          </Link>
        </nav>

      </div>
    </header>
  );
}