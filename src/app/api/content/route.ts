import { settings } from "@/lib/admin/store";
import { initialFor, pages, customPage } from "@/lib/admin/model";
export async function GET(req: Request) {
  const page = new URL(req.url).searchParams.get("page") || "home";
  if (!Object.hasOwn(pages, page) && !customPage(page))
    return Response.json([], { status: 404 });
  const initial = initialFor(page);
  try {
    return Response.json(
      (
        await settings.findOne({
          _id: page === "home" ? "published" : "published:" + page,
        })
      )?.value ?? initial,
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch {
    return Response.json(initial, { status: 503 });
  }
}
