import { User } from "./lib/db/schema";
import { getPostsForUser } from "./lib/db/queries/posts"

export async function handlerBrowse(cmdName: string, user: User, ...args: string[]){
    let limit: number | undefined;
    if (typeof(+args[0]) === "number"){
        limit = +args[0];
    }
    const result = await getPostsForUser(user.id, limit);

    for (const post of result){
        console.log(post.title);
    }
}