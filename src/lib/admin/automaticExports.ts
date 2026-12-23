import { ObjectId, type Db } from "mongodb";
import { database } from "@/lib/database";
import { ADMIN_RECIPIENT_EMAIL } from "@/lib/email/config";
import { sendEmail } from "@/lib/email/mailer";
import { csvText, directoryRows } from "./csv";
import { partnerTypes, reg, type Entry } from "./model";
import { preview } from "./store";

const size = 100;
type Directory = "registrations" | "partnerships";
type Batch = {
  directory: Directory;
  ids: ObjectId[];
  status: "sending" | "failed" | "sent";
  leaseUntil: Date;
  attempts: number;
  sentAt?: Date;
  messageId?: string;
};
const lease = () => new Date(Date.now() + 10 * 60 * 1000);

// Reserve exactly 100 unassigned submissions and persist their IDs together.
// Atlas retries concurrent write conflicts before any email is sent.
async function claim(db: Db, directory: Directory) {
  const batches = db.collection<Batch>("csv_exports");
  const entries = db.collection("form_submissions");
  const pending = {
    formType: { $in: directory === "registrations" ? [reg] : partnerTypes },
    csvBatch: null,
  };
  const retry = await batches.findOneAndUpdate(
    { directory, status: { $ne: "sent" }, leaseUntil: { $lte: new Date() } },
    { $set: { status: "sending", leaseUntil: lease() }, $inc: { attempts: 1 } },
    { sort: { _id: 1 }, returnDocument: "after" },
  );
  if (retry) return retry;
  if ((await entries.countDocuments(pending, { limit: size })) < size)
    return null;
  return db.client.withSession((session) =>
    session.withTransaction(async () => {
      const docs = await entries
        .find(pending, { session, projection: { _id: 1 } })
        .sort({ createdAt: 1, _id: 1 })
        .limit(size)
        .toArray();
      if (docs.length !== size) return null;
      const batch: Batch & { _id: ObjectId } = {
        _id: new ObjectId(),
        directory,
        ids: docs.map((d) => d._id),
        status: "sending",
        leaseUntil: lease(),
        attempts: 1,
      };
      const result = await entries.updateMany(
        { ...pending, _id: { $in: batch.ids } },
        { $set: { csvBatch: batch._id } },
        { session },
      );
      if (result.modifiedCount !== size) throw Error("Incomplete CSV batch");
      await batches.insertOne(batch, { session });
      return batch;
    }),
  );
}

export async function exportBatches(formType: string) {
  if (preview) return;
  const directory =
    formType === reg
      ? "registrations"
      : partnerTypes.includes(formType)
        ? "partnerships"
        : null;
  if (!directory) return;
  const db = database();
  const batches = db.collection<Batch>("csv_exports");
  for (;;) {
    const batch = await claim(db, directory);
    if (!batch) return;
    const owner = {
      _id: batch._id,
      status: "sending" as const,
      attempts: batch.attempts,
    };
    let messageId: string | undefined;
    try {
      const docs = await db
        .collection("form_submissions")
        .find({ _id: { $in: batch.ids } })
        .sort({ createdAt: 1, _id: 1 })
        .toArray();
      if (docs.length !== size) throw Error("Missing batch entries");
      const records = docs.map((row) => ({
        ...row,
        _id: String(row._id),
      })) as Entry[];
      const content = Buffer.from(csvText(directoryRows(records)), "utf8");
      const label =
        directory === "registrations"
          ? "registrations"
          : "partnership enquiries";
      const text =
        "Attached are 100 new WDLA " +
        label +
        ". This file contains personal information. Please keep it private.";
      const result = await sendEmail({
        to: ADMIN_RECIPIENT_EMAIL,
        subject: "WDLA | 100 new " + label,
        text,
        html: "<p>" + text + "</p>",
        csv: {
          filename: "wdla-" + directory + "-" + batch._id + ".csv",
          content,
        },
      });
      if (!result.delivered) throw Error("CSV delivery unavailable");
      messageId = result.messageId;
    } catch (error) {
      await batches.updateOne(owner, {
        $set: { status: "failed", leaseUntil: new Date() },
      });
      throw error;
    }
    await batches.updateOne(owner, {
      $set: { status: "sent", sentAt: new Date(), messageId },
    });
  }
}
