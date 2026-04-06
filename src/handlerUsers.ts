import { readConfig } from "./config";
import { getUsers } from "./lib/db/queries/users";


export async function handlerUsers(cmdName: string, ...args: string[]){
    const users = await getUsers();
    const currUser = readConfig().currentUserName;
    for (const user of users){
        console.log(`* ${user.name} ${user.name === currUser ? "(current)" : ""}`);
    }
}