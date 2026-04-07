import { CommandHandler, UserCommandHandler } from "./command";
import { readConfig } from "./config";
import { getUser } from "./lib/db/queries/users";

export function middlewareLoggedIn(handler: UserCommandHandler): CommandHandler {
    return async (cmdName: string, ...args: string[]) => {
        const config = readConfig();
        if (!config.currentUserName){
            throw new Error("No logged in user");
        }
        const user = await getUser(config.currentUserName);
        if (!user){
            throw new Error("Invalid username. Please login again.");
        }
        await handler(cmdName, user, ...args);
    }
}