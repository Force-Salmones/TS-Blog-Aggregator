import { Feed, User } from "src/lib/db/queries/utils";
import { db } from "..";
import { users, feeds, feed_follows } from "../schema";
import { readConfig } from "src/config";
import { eq } from "drizzle-orm";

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