import { processSubmission } from "@/lib/processSubmission";

export async function POST(request: Request) {
  return processSubmission(request, await request.json().catch(() => null));
}
