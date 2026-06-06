import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

// In-memory saved colleges store
const savedMap: Record<string, string[]> = {};

export async function GET(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ saved: savedMap[user.id] || [] });
}

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collegeId } = await req.json();
  if (!savedMap[user.id]) savedMap[user.id] = [];
  if (!savedMap[user.id].includes(collegeId)) savedMap[user.id].push(collegeId);
  return NextResponse.json({ saved: savedMap[user.id] });
}

export async function DELETE(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { collegeId } = await req.json();
  savedMap[user.id] = (savedMap[user.id] || []).filter((id) => id !== collegeId);
  return NextResponse.json({ saved: savedMap[user.id] });
}
