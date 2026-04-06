import { readConfig } from "./config";
import { createFeedFollow, getFeed } from "./lib/db/queries/feeds";
import { getUser } from "./lib/db/queries/users";


export async function handlerFollow(cmdName: string, ...args: string[]){
    const url = args[0];
    const config = readConfig();
    const user = await getUser(config.currentUserName);
    const feed = await getFeed(url);
    const result = await createFeedFollow(user!.id, feed.id);
    console.log(`${result[0].user_name} followed ${result[0].feed_name} successfully`);
}