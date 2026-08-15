import { State } from '../state.js'

export async function commandCatch(state: State, ...arg: string[]){

    const inputPokemon = arg[0];

    const pokemon = await state.pokeapi.fetchPokemon(inputPokemon);

    if(!pokemon){
        state.rl.prompt();
        return;
    }

    console.log(`Throwing a Pokeball at ${pokemon.name}...`);//

    const MIN_CHANCE = 0.1;
    const MAX_XP = 230;

    const catchChance = Math.max(MIN_CHANCE, 1 - pokemon.xp/MAX_XP);
    const roll = Math.random();

    if(roll < catchChance){ // pokemon caught

        console.log(`${pokemon.name} was caught!`);
        state.pokedex[pokemon.name] = pokemon;
        console.log("You may now inspect it with the inspect command.")

    } else { // pokemon not caught
        
        console.log(`${pokemon.name} escaped!, try again.`);

    }

    state.rl.prompt();

}