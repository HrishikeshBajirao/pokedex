import { State } from '../state.js'

export async function commandMapb(state: State){
    if(state.previousLocationsURL === ""){
        console.log("you're on the first page");
        return;
    }

    const locations = await state.pokeapi.fetchLocations(state.previousLocationsURL)

    state.nextLocationsURL = locations.next === null ? "" : locations.next;
    state.previousLocationsURL = locations.previous === null ? "" : locations.previous;

    locations.results.map((location) => console.log(location.name));
    state.rl.prompt();
    
}