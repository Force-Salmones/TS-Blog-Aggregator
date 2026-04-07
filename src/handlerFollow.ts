import { createFeedFollow, getFeed } from "./lib/db/queries/feeds";
import { User } from "./lib/db/schema";


export async function handlerFollow(cmdName: string, user: User, ...args: string[]){
    const url = args[0];
    const feed = await getFeed(url);
    const result = await createFeedFollow(user.id, feed.id);
    console.log(`${result[0].user_name} followed ${result[0].feed_name} successfully`);
}