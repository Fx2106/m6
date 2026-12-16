import type { PokemonSummary } from "@/lib/pokeapi";

import PokemonCard from "./PokemonCard";

interface PokemonGridProps {
  pokemon: PokemonSummary[];
}

export default function PokemonGrid({
  pokemon,
}: PokemonGridProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {pokemon.map((item) => (
        <PokemonCard
          key={item.id}
          pokemon={item}
        />
      ))}
    </div>
  );
}