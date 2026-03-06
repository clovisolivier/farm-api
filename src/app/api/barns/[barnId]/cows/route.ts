import { NextResponse } from "next/server"
import { farms } from "@/db/store"

export async function POST(req: Request, 
    { params }: { params: Promise<{ barnId: string }> }
) {

  const { barnId } = await params;

  const barn = farms
    .flatMap(f => f.barns)
    .find(b => b.id === barnId)

  if (!barn) {
    return NextResponse.json({ error: "barn not found" }, { status: 404 })
  }

  const body = await req.json().catch(() => null);
  const name = body?.name;

  if (typeof name !== "string" || name.trim().length < 2) {
    return Response.json(
      { error: "VALIDATION_ERROR", message: "name must be a string (min 2 chars)" },
      { status: 400 }
    );
  }

  const cow = {
    id: crypto.randomUUID(),
    name: body.name
  }

  barn.cows.push(cow)

  return NextResponse.json({ cow }, { status: 201 })
}