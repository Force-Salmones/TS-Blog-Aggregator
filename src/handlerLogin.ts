import { setUser } from "./config";
import { getUser } from "./lib/db/queries/users";

export async function handlerLogin(cmdName: string, ...args: string[]){
    if (args.length === 0){
        throw new Error("Missing username argument for login command.");
    } else if (!(await getUser(args[0]))){
        throw new Error("User not found.");
    }
    setUser(args[0]);
    console.log(`Successfully logged in user: ${args[0]}`);
}