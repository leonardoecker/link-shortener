import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@/infra/config/env";
import postgres from "postgres";

export const pg = postgres(env.DATABASE_URL);
export const db = drizzle(env.DATABASE_URL);
