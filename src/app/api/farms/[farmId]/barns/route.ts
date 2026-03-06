import { NextResponse } from "next/server"
import { farms } from "@/db/store"

export async function POST(req: Request, 
    { params }: { params: Promise<{ farmId: string }> }) {

  const { farmId } = await params;

  const farm = await farms.find(f => f.id === farmId)

  if (!farm) {
    return NextResponse.json({ error: "farm not found" }, { status: 404 })
  }

  const body = await req.json().catch(() => null);
  const name = body?.name;

  if (typeof name !== "string" || name.trim().length < 2) {
    return Response.json(
      { error: "VALIDATION_ERROR", message: "name must be a string (min 2 chars)" },
      { status: 400 }
    );
  }

  const barn = {
    id: crypto.randomUUID(),
    name: body.name,
    cows: []
  }

  farm.barns.push(barn)

  return NextResponse.json({ barn }, { status: 201 })
}