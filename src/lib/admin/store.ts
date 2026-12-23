import { database } from "@/lib/database";
import { ObjectId, type Document } from "mongodb";
import {
  mkdirSync,
  readFileSync,
  writeFileSync,
  renameSync,
  existsSync,
} from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
export const preview =
  process.env.NODE_ENV === "development" &&
  process.env.WDLA_LOCAL_PREVIEW === "true";
type Row = Document & { _id: string };
const root = path.join(process.cwd(), ".wdla-local");
// Single-process development store only. Never switch to this on a Mongo error.
function local(name: string) {
  mkdirSync(root, { recursive: true });
  const file = path.join(root, name + ".json");
  const rows: Row[] = existsSync(file)
    ? JSON.parse(readFileSync(file, "utf8"))
    : [];
  function save() {
    const temp = file + randomUUID();
    writeFileSync(temp, JSON.stringify(rows), { mode: 0o600 });
    renameSync(temp, file);
  }
  return { rows, save };
}
function match(row: Row, q: Document) {
  return Object.entries(q).every(([key, val]) =>
    val === null ? row[key] == null : row[key] === val,
  );
}
function filter(name: string, q: Document) {
  return name === "form_submissions" && typeof q._id === "string"
    ? { ...q, _id: new ObjectId(q._id) }
    : q;
}
export function store(name: string) {
  const db = () =>
    database().collection<Document & { _id: string | ObjectId }>(name);
  return {
    async findOne(q: Document) {
      return preview
        ? local(name).rows.find((r) => match(r, q))
        : db().findOne(filter(name, q));
    },
    async list(q: Document = {}): Promise<Row[]> {
      if (preview)
        return local(name)
          .rows.filter((r) => match(r, q))
          .reverse();
      return (
        await db().find(filter(name, q)).sort({ createdAt: -1 }).toArray()
      ).map((r) => ({ ...r, _id: String(r._id) }));
    },
    async insertOne(data: Document) {
      const id = data._id ?? new ObjectId();
      if (!preview) {
        await db().insertOne({ ...data, _id: id });
        return { insertedId: String(id) };
      }
      const { rows, save } = local(name);
      if (rows.some((r) => r._id === String(id))) throw Error("Duplicate");
      rows.push({ ...data, _id: String(id) });
      save();
      return { insertedId: String(id) };
    },
    async updateOne(
      q: Document,
      update: { $set: Document },
      options = { upsert: false },
    ) {
      if (!preview) return db().updateOne(filter(name, q), update, options);
      const { rows, save } = local(name);
      const row = rows.find((r) => match(r, q));
      if (row) Object.assign(row, update.$set);
      else if (options.upsert) rows.push({ _id: q._id, ...update.$set });
      else return { matchedCount: 0 };
      save();
      return { matchedCount: row ? 1 : 0 };
    },
    async removeIds(ids: string[]) {
      if (!preview) {
        const result = await db().deleteMany({ _id: { $in: ids } });
        return result.deletedCount;
      }
      const { rows, save } = local(name);
      const before = rows.length;
      for (let i = rows.length - 1; i >= 0; i--) {
        if (ids.includes(rows[i]._id)) rows.splice(i, 1);
      }
      if (before !== rows.length) save();
      return before - rows.length;
    },
    async remove(q: Document) {
      if (!preview) return db().deleteOne(filter(name, q));
      const data = local(name);
      const i = data.rows.findIndex((r) => match(r, q));
      if (i >= 0) {
        data.rows.splice(i, 1);
        data.save();
      }
    },
  };
}
export const submissions = store("form_submissions");
export const settings = store("admin_settings");
export const users = store("admin_users");
export const sessions = store("admin_sessions");
