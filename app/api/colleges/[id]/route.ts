import { NextRequest, NextResponse } from "next/server";
import { MOCK_COLLEGES } from "@/lib/data";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const college = MOCK_COLLEGES.find((c) => c.id === id);
  if (!college) return NextResponse.json({ error: "College not found" }, { status: 404 });
  return NextResponse.json(college);
}
