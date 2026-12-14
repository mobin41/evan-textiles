import postgres from "postgres";
import { drizzle, type PostgresJsDatabase } from "drizzle-orm/postgres-js";
import * as schema from "./schema";

type Database = PostgresJsDatabase<typeof schema>;

const globalForDb = globalThis as typeof globalThis & {
  postgresClient?: ReturnType<typeof postgres>;
  drizzleDb?: Database;
};

export function isDatabaseConfigured() {
  if (
    process.env.NODE_ENV !== "production" &&
    process.env.TEXTILES_DEMO_MODE === "true"
  ) {
    return false;
  }
  return Boolean(process.env.DATABASE_URL);
}

export function getDb() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required for database operations.");
  }

  if (!globalForDb.drizzleDb) {
    globalForDb.postgresClient ??= postgres(process.env.DATABASE_URL, {
      prepare: false,
      max: 10,
    });
    globalForDb.drizzleDb = drizzle(globalForDb.postgresClient, { schema });
  }

  return globalForDb.drizzleDb;
}
