import type { State } from '../state.js'

export async function commandExplore(state: State, ...arg:string[]){
    const locationInput = arg[0];
    
    const pokemons = await state.pokeapi.fetchPokemonsInLocation(locationInput);

    if(!pokemons){
        state.rl.prompt();
        return;
    }
    
    console.log(`Exploring ${locationInput}...`);
    console.log('Found Pokemon:');

    pokemons.map((pokemon) => {
        console.log(` - ${pokemon.name}`);
    })

    state.rl.prompt();
}