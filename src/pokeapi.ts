import { Cache } from './pokecache.js'

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  cacheMem = new Cache(10000);

  constructor() {}

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {

    const url = pageURL || `${PokeAPI.baseURL}/location-area`;

    //check if present in cache and return
    const cacheEntry = this.cacheMem.get(url);

    if(cacheEntry !==  undefined){
      return cacheEntry.val;
    }

    //fetch data from apis
    let data
    try{
      const response = await fetch(url);
      data = await response.json();
    } catch (err) {
      console.log(`Error fetching location Lists - ${url}`, err)
    }

    //add new data to cache and return
    this.cacheMem.add(url, data)

    return data;

  }

  async fetchPokemonsInLocation(locationName: string): Promise<Location[] | undefined> {

    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    //check if pokemon list for locationName present in cache and return if present
    const cacheEntry = this.cacheMem.get(locationName);

    if(cacheEntry !== undefined){
      return cacheEntry.val
    }

    let data;
    try{
      const response = await fetch(url);

      //return empty array if location not found
      if (!response.ok) {
        console.log(`Could not find location: ${locationName}`);
        return undefined;
      }

      data = await response.json();
    } catch (err) {
      console.error(`Error fetching Pokemon List for location - ${locationName}: `, err)
    }

    const pokemons = data.pokemon_encounters.map((encounter: Encounter) => encounter.pokemon)

    //add to cache
    this.cacheMem.add(locationName, pokemons)

    return pokemons;

  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon | undefined> {

    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    let data;
    try{
      const response = await fetch(url);

      if (!response.ok) {
        console.log(`Could not find pokemon: ${pokemonName}`);
        return undefined;
      }

      data = await response.json();
    } catch (err) {
      console.log(`Error fetching pokemon - ${pokemonName}: `, err)
    }

    const pokemon = {
      name: data.name,
      xp: data.base_experience,
      weight: data.weight,
      height: data.height,
      types: data.types.map((item: {
          type:{
            name: string
          }
        }) => item.type.name),

      stats: data.stats.map((item: {
        base_stat: number, 
        stat: {
          name: string
        }
      }) => (
        {
          name: item.stat.name,
          value: item.base_stat
        }
      ))
    }

    return pokemon
    
  }
}

export type ShallowLocations = {
  count: number
  next: string
  previous: string
  results: Location[]
};

export type Location = {
    name: string
    url: string
};

type Encounter = {
  pokemon: Location
}

export type Pokemon = {
  name: string
  xp: number
  weight: number
  height: number
  stats: {
    name: string
    value: number
  }[]
  types: string[] 
}
