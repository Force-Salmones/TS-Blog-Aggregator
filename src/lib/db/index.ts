import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "./schema";
import { readConfig } from "../../config";

const config = readConfig();
const conn = postgres("postgres://postgres:postgres@127.0.0.1:5432/gator");
export const db = drizzle(conn, { schema });