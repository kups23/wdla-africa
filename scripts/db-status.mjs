import nextEnv from "@next/env";
import { MongoClient } from "mongodb";

nextEnv.loadEnvConfig(process.cwd(), true);
const uri = process.env.MONGODB_URL;
let client;
try {
  if (!uri) throw new Error("Missing MONGODB_URL");
  client = new MongoClient(uri, { serverSelectionTimeoutMS: 10000 });
  const db = client.db(
    process.env.MONGODB_DB?.trim() ||
      (uri.split("?")[0].split("/")[3] ? undefined : "wdla"),
  );
  await db.command({ ping: 1 });
  console.log("MongoDB connected to", db.databaseName);
  if (process.env.WDLA_LOCAL_PREVIEW === "true") {
    console.warn(
      "Local preview is enabled. Development writes go to local files.",
    );
  }
  const collection = db.collection("form_submissions");
  const [forms, settings, members, preferences] = await Promise.all([
    collection
      .aggregate([
        {
          $group: {
            _id: "$formType",
            total: { $sum: 1 },
            latest: { $max: "$createdAt" },
          },
        },
        { $sort: { _id: 1 } },
      ])
      .toArray(),
    db.collection("admin_settings").countDocuments(),
    db.collection("admin_users").countDocuments(),
    db.collection("email_preferences").countDocuments(),
  ]);
  console.table({
    form_submissions: forms.reduce((sum, row) => sum + row.total, 0),
    admin_settings: settings,
    admin_users: members,
    email_preferences: preferences,
  });
  if (forms.length)
    console.table(
      forms.map((row) => ({
        form: row._id,
        total: row.total,
        latest: row.latest,
      })),
    );
  console.log(
    "The environment-configured Super Admin is excluded from admin_users.",
  );
} catch (error) {
  console.error(
    uri
      ? "MongoDB check failed. " + (error.codeName || error.name)
      : "Missing MONGODB_URL",
  );
  process.exitCode = 1;
} finally {
  await client?.close();
}
