import { NextResponse } from "next/server";

import { getPokemon } from "@/lib/pokeapi";

import {
  addToTeam,
  getTeam,
  removeFromTeam,
} from "@/lib/team-store";

export const dynamic = "force-dynamic";

// GET: obtener el equipo
export async function GET() {
  return NextResponse.json({
    team: getTeam(),
  });
}

// POST: añadir un Pokémon
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        error: "El cuerpo de la petición no contiene JSON válido.",
      },
      {
        status: 400,
      }
    );
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("name" in body) ||
    typeof body.name !== "string"
  ) {
    return NextResponse.json(
      {
        error: "Debes proporcionar un nombre de Pokémon válido.",
      },
      {
        status: 400,
      }
    );
  }

  const name = body.name.trim().toLowerCase();

  if (!/^[a-z0-9-]+$/.test(name) || name.length > 50) {
    return NextResponse.json(
      {
        error: "El nombre del Pokémon contiene caracteres no válidos.",
      },
      {
        status: 400,
      }
    );
  }

  try {
    // Comprobar que el Pokémon existe
    const pokemon = await getPokemon(name);

    if (!pokemon) {
      return NextResponse.json(
        {
          error: "El Pokémon solicitado no existe.",
        },
        {
          status: 404,
        }
      );
    }

    const result = addToTeam({
      id: pokemon.id,
      name: pokemon.name,
      image: pokemon.image,
      types: pokemon.types,
    });

    if (!result.success) {
      return NextResponse.json(
        {
          error: result.message,
          team: result.team,
        },
        {
          status: 409,
        }
      );
    }

    return NextResponse.json(
      {
        message: result.message,
        team: result.team,
      },
      {
        status: 201,
      }
    );

  } catch {
    return NextResponse.json(
      {
        error: "No se pudo consultar la base de datos de Pokémon.",
      },
      {
        status: 502,
      }
    );
  }
}

// DELETE: eliminar un Pokémon
export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);

  const name = searchParams.get("name");

  if (!name) {
    return NextResponse.json(
      {
        error: "Debes indicar el nombre del Pokémon.",
      },
      {
        status: 400,
      }
    );
  }

  const normalizedName = name.trim().toLowerCase();

  if (
    !/^[a-z0-9-]+$/.test(normalizedName) ||
    normalizedName.length > 50
  ) {
    return NextResponse.json(
      {
        error: "El nombre del Pokémon no es válido.",
      },
      {
        status: 400,
      }
    );
  }

  const removed = removeFromTeam(normalizedName);

  if (!removed) {
    return NextResponse.json(
      {
        error: "El Pokémon no está en tu equipo.",
      },
      {
        status: 404,
      }
    );
  }

  return NextResponse.json({
    message: `${normalizedName} eliminado del equipo.`,
    team: getTeam(),
  });
}