import { deleteFeedFollow } from "./lib/db/queries/feeds";
import { User } from "./lib/db/schema";

export async function handlerUnfollow(cmdName: string, user: User, ...args: string[]){
    await deleteFeedFollow(user.id, args[0]);
}