import { db } from "..";
import { users } from "../schema";
import { eq } from 'drizzle-orm';
import { firstOrUndefined } from "./utils";

export async function createUser(name: string) {
  const [result] = await db.insert(users).values({ name: name }).returning();
  return result;
}

export async function getUser(name: string) {
  const query = await 
    db.select()
      .from(users)
      .where(eq(users.name, name));
  return firstOrUndefined(query);
}

export async function getUsers() {
  const query = await
    db.select().from(users);

  return query;
}

export async function resetDB() {
  await db.delete(users);
  if ((await db.select()
             .from(users)).length > 0){
    throw new Error("Database deletion unsuccessful.");
  }
}