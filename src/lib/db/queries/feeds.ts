import { fetchFeed } from "src/fetchFeed";
import { db } from "..";
import { users, feeds, feed_follows } from "../schema";
import { eq, and, sql } from "drizzle-orm";
import { createPost, hasPost } from "./posts";

export async function createFeed(name: string, url: string, user_id: string) {
    const [result] = await db.insert(feeds).values({
        name: name,
        url: url,
        userId: user_id
        }).returning();
    await createFeedFollow(user_id, result.id);
    return result;
}

export async function getFeed(url: string) {
  const [result] = await db.select()
                           .from(feeds)
                           .where(eq(feeds.url, url));
  return result;
}

export async function getFeeds() {
  const query = await
    db.select().from(feeds);

  return query;
}

export async function createFeedFollow(userId: string, feedId: string) {
  const query = await db.insert(feed_follows).values({
    userId: userId,
    feedId: feedId
  }).returning();
  
  const result = await db.select({
    feed_follows_id: feed_follows.id,
    feed_follows_created_at: feed_follows.createdAt,
    feed_follows_updated_at: feed_follows.updatedAt,
    feed_follows_user_id: feed_follows.userId,
    feed_follows_feed_id: feed_follows.feedId,
    feed_name: feeds.name,
    user_name: users.name
  }).from(feed_follows)
  .where(eq(feed_follows.id, query[0].id))
  .innerJoin(feeds, eq(feed_follows.feedId, feeds.id))
  .innerJoin(users, eq(feed_follows.userId, users.id));

  return result;
}

export async function getFeedFollowsForUser(userId: string) {
  const result = await db.select({
    feed_follows_id: feed_follows.id,
    feed_follows_created_at: feed_follows.createdAt,
    feed_follows_updated_at: feed_follows.updatedAt,
    feed_follows_user_id: feed_follows.userId,
    feed_follows_feed_id: feed_follows.feedId,
    feed_name: feeds.name,
    user_name: users.name
  }).from(feed_follows)
  .where(eq(feed_follows.userId, userId))
  .innerJoin(feeds, eq(feed_follows.feedId, feeds.id))
  .innerJoin(users, eq(feed_follows.userId, users.id));

  return result;
}

export async function deleteFeedFollow(userId: string, url: string) {
  const feed = await getFeed(url);
  await db.delete(feed_follows).where(
    and(
      eq(feed_follows.userId, userId),
      eq(feed_follows.feedId, feed.id)
    ));
}

export async function markFeedFetched(url: string) {
    await db.update(feeds)
            .set({
                lastFetchedAt: new Date(),
                updatedAt: new Date()
            })
            .where(eq(feeds.url, url));
        }

export async function getNextFeedToFetch() {
    const query = await db.select()
                            .from(feeds)
                            .orderBy(sql`${feeds.lastFetchedAt} asc nulls first`);
    return query[0];
}

export async function scrapeFeeds(){
    const feed = await getNextFeedToFetch();
    await markFeedFetched(feed.url);
    const result = await fetchFeed(feed.url);
    for (const item of result.channel.item){
        if (!hasPost(item.link)){
        createPost(item.title,item.link,feed.id,item.description,item.pubDate);
        }
    }
}