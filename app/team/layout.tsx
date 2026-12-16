import type { ReactNode } from "react";

export default function TeamLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <section>
      <div className="mx-auto max-w-7xl px-6 pt-6">
        <p className="text-[10px] font-black tracking-[0.35em] text-red-400">
          GAMEDEX / TRAINER TEAM
        </p>
      </div>

      {children}
    </section>
  );
}