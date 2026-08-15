import { cleanInput } from './repl.js'
import { initState, State } from './state.js'

function main() {
  
    const state: State = initState()

    state.rl.prompt()

    state.rl.on("line", async (input) => {
        if(!input){
            state.rl.prompt();
            return;
        } else {
            const words = cleanInput(input);
            const userCommand = words[0];

            const foundEntry = Object.entries(state.commands).find(([key]) => key === userCommand);
            const foundCallback = foundEntry ? foundEntry[1].callback : undefined;

            if(foundCallback){
                try{
                    await foundCallback(state, words[1]);
                } catch (err) {
                    console.log("Error fetching data", err)
                }
            } else {
                console.log("Unknown command");
                state.rl.prompt();
            }
        } 
    })

}

main();