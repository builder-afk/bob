import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * The database address with a limit on its connection pool. Every server process has a pool of
 * its own, so processes × DATABASE_POOL_SIZE must stay under what PostgreSQL allows (100 by
 * default). A `connection_limit` or `pool_timeout` already in DATABASE_URL wins.
 */
function pooledUrl() {
  const address = process.env.DATABASE_URL;
  if (!address || !URL.canParse(address)) return address;
  const url = new URL(address);
  if (!url.searchParams.has("connection_limit")) {
    url.searchParams.set("connection_limit", process.env.DATABASE_POOL_SIZE || "5");
  }
  if (!url.searchParams.has("pool_timeout")) url.searchParams.set("pool_timeout", "10");
  return url.toString();
}

/** One client, and so one pool, for the whole process. Without the global, each API route could open its own. */
export const prisma = (globalForPrisma.prisma ??= new PrismaClient({
  datasourceUrl: pooledUrl(),
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
}));
