import { readConfig } from "./config";
import { createFeed } from "./lib/db/queries/feeds";
import { getUser } from "./lib/db/queries/users";
import { feeds, users } from "./lib/db/schema";

export async function handlerAddFeed(cmdName: string, ...args: string[]){
    if (args.length < 2){
        throw new Error("Insufficient arguments for addfeed command");
    }
    const config = readConfig();
    const user = await getUser(config.currentUserName);
    const feed = await createFeed(args[0], args[1], user!.id);

    printFeed(feed, user!);
}

function printFeed(feed: Feed, user: User) {
    console.log(feed.id, feed.createdAt, feed.updatedAt, feed.name, feed.url, feed.userId);
    console.log(user.id, user.createdAt, user.updatedAt, user.name);
}

export type Feed = typeof feeds.$inferSelect;

export type User = typeof users.$inferSelect;