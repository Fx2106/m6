import type { TeamPokemon } from "./pokeapi";

type TeamStoreGlobal = typeof globalThis & {
  gameDexTeam?: TeamPokemon[];
};

const globalStore = globalThis as TeamStoreGlobal;

function getStore(): TeamPokemon[] {
  if (!globalStore.gameDexTeam) {
    globalStore.gameDexTeam = [];
  }

  return globalStore.gameDexTeam;
}

// Obtener todo el equipo
export function getTeam(): TeamPokemon[] {
  return [...getStore()];
}

// Añadir un Pokémon
export function addToTeam(pokemon: TeamPokemon): {
  success: boolean;
  message: string;
  team: TeamPokemon[];
} {
  const team = getStore();

  const alreadyExists = team.some(
    (item) => item.id === pokemon.id
  );

  if (alreadyExists) {
    return {
      success: false,
      message: "Este Pokémon ya está en tu equipo.",
      team: [...team],
    };
  }

  if (team.length >= 6) {
    return {
      success: false,
      message: "Tu equipo ya tiene seis Pokémon.",
      team: [...team],
    };
  }

  team.push(pokemon);

  return {
    success: true,
    message: `${pokemon.name} se ha unido a tu equipo.`,
    team: [...team],
  };
}

// Eliminar un Pokémon
export function removeFromTeam(name: string): boolean {
  const team = getStore();

  const filtered = team.filter(
    (pokemon) => pokemon.name !== name
  );

  if (filtered.length === team.length) {
    return false;
  }

  globalStore.gameDexTeam = filtered;

  return true;
}