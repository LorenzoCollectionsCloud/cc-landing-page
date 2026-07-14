import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error(
    "DATABASE_URL is not set. Copy .env.example to .env.local and fill in the Supabase pooler connection string."
  );
}

// Supabase's connection pooler runs in transaction mode, which does not support
// prepared statements — postgres-js must be told not to use them.
// max: 1 because each serverless function instance should hold a single
// connection; the pooler multiplexes them across instances.
const client = postgres(connectionString, { prepare: false, max: 1 });

export const db = drizzle(client);
