import type { State } from '../state.js'

export async function commandHelp(state: State){
    console.log("Welcome to the Pokedex!");
    console.log("Usage:\n");
    console.log(`${Object.entries(state.commands)
            .map(([key, value]) => `${value.name}: ${value.description}`)
            .join('\n')
        }`)

    state.rl.prompt();
}