import { readConfig } from "./config";
import { getFeedFollowsForUser, getFeeds } from "./lib/db/queries/feeds";
import { getUser } from "./lib/db/queries/users";

export async function handlerFollowing(cmdName: string, ...args: string[]){
    const config = readConfig();
    const user = await getUser(config.currentUserName);
    const query = await getFeedFollowsForUser(user!.id);
    for (const feed of query){
        console.log(feed.feed_name);
    }
}