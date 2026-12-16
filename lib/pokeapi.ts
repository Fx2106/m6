const API_URL = "https://pokeapi.co/api/v2";

export interface PokemonSummary {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export type TeamPokemon = PokemonSummary;

export interface Pokemon extends PokemonSummary {
  height: number;
  weight: number;
  stats: {
    name: string;
    value: number;
  }[];
}

interface PokemonListResponse {
  count: number;
  results: {
    name: string;
    url: string;
  }[];
}

interface PokemonApiResponse {
  id: number;
  name: string;
  height: number;
  weight: number;

  sprites: {
    front_default: string | null;
    other?: {
      "official-artwork"?: {
        front_default: string | null;
      };
    };
  };

  types: {
    slot: number;
    type: {
      name: string;
    };
  }[];

  stats: {
    base_stat: number;
    stat: {
      name: string;
    };
  }[];
}

function getOfficialArtwork(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

// Obtener una lista de Pokémon
export async function getPokemonList(
  limit: number = 18
): Promise<PokemonSummary[]> {
  const response = await fetch(
    `${API_URL}/pokemon?limit=${limit}&offset=0`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error("No se pudo cargar la Pokédex");
  }

  const data: PokemonListResponse = await response.json();

  return data.results.map((pokemon) => {
    const parts = pokemon.url.split("/").filter(Boolean);
    const id = Number(parts[parts.length - 1]);

    return {
      id,
      name: pokemon.name,
      image: getOfficialArtwork(id),
      types: [],
    };
  });
}

// Obtener los datos completos de un Pokémon
export async function getPokemon(
  name: string
): Promise<Pokemon | null> {
  const safeName = encodeURIComponent(name.toLowerCase().trim());

  const response = await fetch(
    `${API_URL}/pokemon/${safeName}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Error al consultar PokeAPI");
  }

  const data: PokemonApiResponse = await response.json();

  return {
    id: data.id,
    name: data.name,

    image:
      data.sprites.other?.["official-artwork"]?.front_default ??
      data.sprites.front_default ??
      getOfficialArtwork(data.id),

    types: data.types.map((item) => item.type.name),

    height: data.height,
    weight: data.weight,

    stats: data.stats.map((item) => ({
      name: item.stat.name,
      value: item.base_stat,
    })),
  };
}