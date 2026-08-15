import { State } from '../state.js'

export async function commandPokedex(state: State){

    if(Object.keys(state.pokedex).length === 0){
        console.log("Your pokedex is empty, try catching pokemons using the catch command.")
        state.rl.prompt();
        return;
    }

    console.log("Your Pokedex:");
    Object.keys(state.pokedex).map((pokemon) => console.log(` - ${pokemon}`))

    state.rl.prompt();

}