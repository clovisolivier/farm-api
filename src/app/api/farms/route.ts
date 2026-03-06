import { NextResponse } from "next/server"
import { farms } from "@/db/store"

export async function GET() {
  return NextResponse.json({ farms })
}

export async function POST(req: Request) {
  const body = await req.json()

  if (!body?.name) {
    return NextResponse.json(
      { error: "name required" },
      { status: 400 }
    )
  }

  const farm = {
    id: crypto.randomUUID(),
    name: body.name,
    barns: []
  }

  farms.push(farm)

  return NextResponse.json({ farm }, { status: 201 })
}