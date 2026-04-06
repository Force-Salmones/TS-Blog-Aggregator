import { getFeeds } from "./lib/db/queries/feeds";
import { getUsers } from "./lib/db/queries/users";

export async function handlerFeeds(cmdName: string, ...args: string[]){
    const feeds = await getFeeds();
    const users = await getUsers();
    for (const feed of feeds){
        console.log(feed.name,feed.url,users.find((e) => e.id === feed.userId)!.name);
    }
}