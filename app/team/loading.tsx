export default function TeamLoading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12">
        <div className="h-4 w-32 animate-pulse rounded bg-white/10" />

        <div className="mt-5 h-12 w-64 animate-pulse rounded bg-white/10" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-36 animate-pulse rounded-2xl bg-[#111c30]"
          />
        ))}
      </div>
    </main>
  );
}