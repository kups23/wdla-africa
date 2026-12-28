import { connection } from "next/server";
import { agendaWithUpdatedCopy } from "@/lib/agenda";
import { settings } from "@/lib/admin/store";

export async function GET() {
  await connection();
  try {
    const record = await settings.findOne({ _id: "agenda" });
    return Response.json(agendaWithUpdatedCopy(record?.published), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json({ error: "Agenda unavailable" }, { status: 503 });
  }
}
