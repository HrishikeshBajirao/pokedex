import { createInterface, type Interface } from "node:readline";
import { getCommands } from './getCommands.js'
import { PokeAPI, Pokemon } from './pokeapi.js'

export type CLICommand = {
    name: string,
    description: string,
    callback: (state: State, ...arg: string[]) => Promise<void>;
}

export type State = {
    rl: Interface
    commands: Record<string, CLICommand>
    pokeapi: PokeAPI
    nextLocationsURL: string
    previousLocationsURL: string
    pokedex: Record<string, Pokemon>
}

export function initState(): State{
    const rl = createInterface({
        input: process.stdin,
        output: process.stdout,
        prompt: "Pokedex > "
    })
    const commandsRegistry = getCommands()
    const api = new PokeAPI()

    const initialState: State = {
        rl: rl,
        commands: commandsRegistry,
        pokeapi: api,
        nextLocationsURL: "",
        previousLocationsURL: "",
        pokedex: {}
    }

    return initialState;
}