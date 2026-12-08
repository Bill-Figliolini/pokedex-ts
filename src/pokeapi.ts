export class Pokeapi {
  private static readonly baseURL = "https://pokeapi.co/api/v2/";

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const request = await fetch(Pokeapi.baseURL + "location-area/" + pageURL, {
      method: "GET",
    });
    const data = await request.json();
    return data;
  }
  async fetchLocation(locationName: string): Promise<Location> {}
}
export type ShallowLocations = {
  locationNames: string[];
  locationIds: number[];
};
export type Location = {
  name: string;
};
