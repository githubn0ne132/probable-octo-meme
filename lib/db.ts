import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import * as schema from "./schema";

// Initialize the database connection
const sqlite = new Database(process.env.DATABASE_URL?.replace("file:", "") || "data/finance.db");
export const db = drizzle(sqlite, { schema });
