export default function PokemonLoading() {
  return (
    <main className="mx-auto max-w-7xl px-6 pb-24 pt-12">

      <div className="mb-10">
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />

        <div className="mt-5 h-12 w-64 animate-pulse rounded bg-white/10" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="h-72 animate-pulse rounded-3xl border border-white/10 bg-[#111c30]"
          />
        ))}

      </div>

    </main>
  );
}