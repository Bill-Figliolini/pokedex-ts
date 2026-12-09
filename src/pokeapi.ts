export class Pokeapi {
  private static readonly baseURL = "https://pokeapi.co/api/v2/";

  constructor() {}

  async fetchLocations(
    page: number,
    pageSize: number,
  ): Promise<ShallowLocations> {
    const request = await fetch(
      Pokeapi.baseURL +
        `location-area/?limit=${pageSize}&offset=${page * pageSize}`,
      {
        method: "get",
      },
    );
    const data = await request.json();
    return data;
  }
  async fetchLocation(locationName: string): Promise<Location> {
    const request = await fetch(
      Pokeapi.baseURL + "location-area/" + locationName,
      {
        method: "get",
      },
    );
    const data = await request.json();
    return data;
  }
}
export type ShallowLocations = {
  results: Location[];
};
export type Location = {
  name: string;
  url: string;
};
