import { createFeed } from "./lib/db/queries/feeds";
import { Feed, User } from "./lib/db/schema";

export async function handlerAddFeed(cmdName: string, user: User, ...args: string[]){
    if (args.length < 2){
        throw new Error("Insufficient arguments for addfeed command");
    }
    const feed = await createFeed(args[0], args[1], user.id);
    printFeed(feed, user);
}

function printFeed(feed: Feed, user: User) {
    console.log(feed.id, feed.createdAt, feed.updatedAt, feed.name, feed.url, feed.userId);
    console.log(user.id, user.createdAt, user.updatedAt, user.name);
}