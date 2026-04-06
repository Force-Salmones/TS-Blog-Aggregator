import { resetDB } from "./lib/db/queries/users";


export async function handlerReset(cmdName: string, ...args: string[]){
   await resetDB();
   process.exit(0);
}