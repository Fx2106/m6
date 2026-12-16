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

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonListResponse {
  count: number;
  results: PokemonListItem[];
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

// Transformar resultados de PokeAPI en tarjetas completas
async function mapPokemonSummaries(
  results: PokemonListItem[]
): Promise<PokemonSummary[]> {

  return Promise.all(
    results.map(async (item) => {
      const response = await fetch(item.url, {
        next: { revalidate: 3600 },
      });

      if (!response.ok) {
        throw new Error(
          `No se pudieron cargar los datos de ${item.name}`
        );
      }

      const details: PokemonApiResponse = await response.json();

      return {
        id: details.id,
        name: details.name,
        image:
          details.sprites.other?.["official-artwork"]?.front_default ??
          details.sprites.front_default ??
          getOfficialArtwork(details.id),
        types: details.types.map((type) => type.type.name),
      };
    })
  );
}

// Obtener una página del catálogo
export async function getPokemonPage(
  limit: number = 24,
  offset: number = 0
): Promise<{
  pokemon: PokemonSummary[];
  total: number;
}> {

  const response = await fetch(
    `${API_URL}/pokemon?limit=${limit}&offset=${offset}`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error("No se pudo cargar la Pokédex.");
  }

  const data: PokemonListResponse = await response.json();

  const pokemon = await mapPokemonSummaries(data.results);

  return {
    pokemon,
    total: data.count,
  };
}

// Buscar Pokémon por coincidencia en su nombre
export async function searchPokemonPage(
  query: string,
  limit: number = 24,
  offset: number = 0
): Promise<{
  pokemon: PokemonSummary[];
  total: number;
}> {

  const response = await fetch(
    `${API_URL}/pokemon?limit=2000&offset=0`,
    {
      next: { revalidate: 3600 },
    }
  );

  if (!response.ok) {
    throw new Error("No se pudo realizar la búsqueda.");
  }

  const data: PokemonListResponse = await response.json();

  const normalizedQuery = query.trim().toLowerCase();

  const matches = data.results.filter((pokemon) =>
    pokemon.name.includes(normalizedQuery)
  );

  const selected = matches.slice(offset, offset + limit);

  const pokemon = await mapPokemonSummaries(selected);

  return {
    pokemon,
    total: matches.length,
  };
}

// Versión sencilla para reutilizar en la página principal
export async function getPokemonList(
  limit: number = 18
): Promise<PokemonSummary[]> {

  const result = await getPokemonPage(limit, 0);

  return result.pokemon;
}

// Obtener la ficha completa de un Pokémon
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
    throw new Error("Error al consultar PokeAPI.");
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