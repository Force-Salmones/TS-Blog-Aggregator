import { db } from "..";
import { posts } from "../schema";
import { getFeedFollowsForUser } from "./feeds";
import { isValidRfc822Date } from "./utils"
import { inArray, sql, eq } from "drizzle-orm";

export async function createPost(title: string, url: string, feed_id: string, description?: string, published_at?: string) {
    let date: Date | null;
    if (!isValidRfc822Date(published_at)){
        date = null;
    } else {
        date = new Date(published_at!);
    }

    const [result] = await db.insert(posts).values({
        title: title,
        url: url,
        feedId: feed_id,
        description: description,
        publishedAt: date
    }).returning();

    return result;
}

export async function getPostsForUser(userId: string, limit?: number) {
    const feeds = (await getFeedFollowsForUser(userId)).map(e => e.feed_follows_feed_id);

    const query =  db.select()
                     .from(posts)
                     .where(inArray(posts.feedId, feeds))
                     .orderBy(sql`${posts.publishedAt} asc nulls last`)
                     .$dynamic();
    let limitedQuery;
    if (limit){
        limitedQuery = await query.limit(limit);
    }
    return limitedQuery ? limitedQuery : query;
}

export async function hasPost(url: string) {
    const query = await db.select()
                          .from(posts)
                          .where(eq(posts.url, url));
    if (query.length === 1){
        return true;
    }
    return false;
}