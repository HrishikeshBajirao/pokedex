import type { CLICommand } from './state.js'
import { commandExit } from './commands/command_exit.js'
import { commandHelp } from './commands/command_help.js'
import { commandMap } from './commands/command_map.js';
import { commandMapb } from './commands/command_mapb.js';
import { commandExplore } from './commands/command_explore.js';
import { commandCatch } from './commands/command_catch.js';
import { commandInspect } from './commands/command_inspect.js';
import { commandPokedex } from './commands/command_pokedex.js';

export function getCommands(): Record<string, CLICommand>{
    return {
        exit: {
            name: "exit",
            description: "Exit the Pokedex",
            callback: commandExit,
        },
        help: {
            name: "help",
            description: "Displays a help message",
            callback: commandHelp,
        },
        map: {
            name: "map",
            description: "Displays the next 20 locations in Pokemon world",
            callback: commandMap,
        },
        mapb: {
            name: "mapb",
            description: "Displays the previous 20 locations in Pokemon world",
            callback: commandMapb,
        },
        explore: {
            name: "explore",
            description: "Displays list of pokemons in an area using explore <location_name>",
            callback: commandExplore,
        },
        catch: {
            name: "catch",
            description: "Try to catch a pokemon by using catch <pokemon_name>",
            callback: commandCatch,
        },
        inspect: {
            name: "inspect",
            description: "Prints stats and info on a pokemon - inspect <pokemon_name>",
            callback: commandInspect,
        },
        pokedex: {
            name: "pokedex",
            description: "Lists the pokemons in your pokedex",
            callback: commandPokedex,
        }
    };
}