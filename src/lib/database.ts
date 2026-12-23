import { MongoClient } from "mongodb";

let client: MongoClient | undefined;

export function database() {
  const url = process.env.MONGODB_URL?.trim();
  if (!url) throw new Error("MONGODB_URL is required");

  // The driver connects lazily and reuses its pool between requests.
  client ??= new MongoClient(url, {
    serverSelectionTimeoutMS: 8000,
    ignoreUndefined: true,
  });
  const name = process.env.MONGODB_DB?.trim();
  const hasDatabase = url.split("?")[0].split("/")[3];
  return client.db(name || (hasDatabase ? undefined : "wdla"));
}
