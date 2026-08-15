import type { State } from '../state.js'

export async function commandMap(state: State){

    let locations
    if(state.nextLocationsURL === ""){
        locations = await state.pokeapi.fetchLocations();
    } else {
        locations = await state.pokeapi.fetchLocations(state.nextLocationsURL);
    }

    state.nextLocationsURL = locations.next === null ? "" : locations.next;
    state.previousLocationsURL = locations.previous === null ? "" : locations.previous;

    locations.results.map((location) => console.log(location.name))
    state.rl.prompt();

}