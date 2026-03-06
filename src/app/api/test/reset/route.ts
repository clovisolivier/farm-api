import { farms } from "@/db/store";

export async function POST() {
  farms.length = 0;
  return Response.json({ ok: true });
}