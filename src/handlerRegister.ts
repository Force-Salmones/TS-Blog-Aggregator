import { setUser } from "./config";
import { createUser, getUser } from "./lib/db/queries/users";


export async function handlerRegister(cmdName: string, ...args: string[]){
        if (args.length === 0){
            throw new Error("Missing username argument for register command.");
        } else if ((await getUser(args[0]))){
            throw new Error("User already exists.");
        }
        console.log("Hello");
        const userData = await createUser(args[0]);
        console.log(`Successfully created user: ${args[0]}`);
        setUser(args[0]);
        console.log(userData);
}