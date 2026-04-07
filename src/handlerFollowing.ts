import { getFeedFollowsForUser, getFeeds } from "./lib/db/queries/feeds";
import { User } from "./lib/db/schema";

export async function handlerFollowing(cmdName: string, user: User, ...args: string[]){
    const query = await getFeedFollowsForUser(user.id);
    for (const feed of query){
        console.log(feed.feed_name);
    }
}