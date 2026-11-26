import { MongoClient, type Db } from "mongodb";

/** One client per server instance (and one across dev hot reloads). Null when MONGODB_URI is not set. */
const g = globalThis as unknown as { _mongo?: Promise<MongoClient> };

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri) return null;
  g._mongo ??= new MongoClient(uri, { serverSelectionTimeoutMS: 8000 }).connect().catch((e) => {
    g._mongo = undefined;
    throw e;
  });
  const client = await g._mongo;
  return client.db(process.env.MONGODB_DB || "portfolio");
}
