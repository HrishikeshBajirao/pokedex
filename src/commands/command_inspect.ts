import { State } from '../state.js'

export async function commandInspect(state: State, ...arg:string[]){

    const inputPokemon = arg[0];

    const pokemon = state.pokedex[inputPokemon];

    if(!pokemon){
        console.log(`You have not yet caught ${inputPokemon}. try to catch it using the catch command, type help for more info.`)
        state.rl.prompt();
        return;
    }

    console.log(
        `Name: ${pokemon.name}
Height: ${pokemon.height}
Weight: ${pokemon.weight}
Stats:\n${pokemon.stats.map((stat) => `  -${stat.name}: ${stat.value}`).join("\n")}
Types:\n${pokemon.types.map((type) => `  - ${type}`).join("\n")} `
    )

    state.rl.prompt();

}