import { PokeCache } from "./pokecache.js";

export class Pokeapi {
  private static readonly baseURL = "https://pokeapi.co/api/v2/";
  private cache = new PokeCache(300_000);

  constructor() {}

  async fetchLocations(
    page: number,
    pageSize: number,
  ): Promise<ShallowLocations> {
    const url =
      Pokeapi.baseURL +
      `location-area/?limit=${pageSize}&offset=${page * pageSize}`;
    let value = this.cache.existing_or_callback(url, async () => {
      const request = await fetch(url, {
        method: "get",
      });
      if (!request.ok) {
        throw new Error(`PokeAPI returned Error: ${request.status}`);
      }
      return (await request.json()) as ShallowLocations;
    });
    return value;
  }

  async fetchLocation(
    locationName: string,
  ): Promise<LocationDetails | undefined> {
    const url = Pokeapi.baseURL + "location-area/" + locationName;
    const data = this.cache.existing_or_callback(url, async () => {
      const request = await fetch(url, {
        method: "get",
      });
      if (!request.ok) {
        return undefined;
      }
      const response = await request.json();

      const pokemon: string[] = [];

      for (const encounter of response.pokemon_encounters) {
        pokemon.push(encounter.pokemon.name);
      }

      return {
        name: response.name,
        pokemon,
      };
    });
    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<PokemonDetails | undefined> {
    const url = Pokeapi.baseURL + "pokemon/" + pokemonName;
    const data = this.cache.existing_or_callback(url, async () => {
      const request = await fetch(url, {
        method: "get",
      });
      if (!request.ok) {
        return undefined;
      }
      const response = await request.json();

      return {
        name: response.name,
        catchRate: response.base_experience,
      };
    });

    return data;
  }

  closeCache() {
    this.cache.stopReapLoop();
  }
}
export type ShallowLocations = {
  results: Location[];
};
export type Location = {
  name: string;
  url: string;
};

export type LocationDetails = {
  name: string;
  pokemon: string[];
};

export type PokemonDetails = {
  name: string;
  catchRate: number;
};
