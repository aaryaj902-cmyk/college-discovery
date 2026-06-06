import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

interface Answer { id: string; body: string; author: string; createdAt: string; }
interface Question { id: string; title: string; body: string; author: string; collegeId?: string; createdAt: string; answers: Answer[]; }

const questions: Question[] = [
  { id: "q1", title: "What is the hostel fee at IIT Bombay?", body: "I want to know the hostel charges separately from tuition.", author: "Rahul S.", collegeId: "1", createdAt: new Date().toISOString(), answers: [{ id: "a1", body: "Hostel fees at IITB are approximately ₹30,000–₹40,000 per year depending on the room type.", author: "Alumni", createdAt: new Date().toISOString() }] },
  { id: "q2", title: "Does BITS Pilani have good startup culture?", body: "Looking for colleges with strong entrepreneurship ecosystem.", author: "Priya M.", collegeId: "2", createdAt: new Date().toISOString(), answers: [{ id: "a2", body: "Yes! BITS has an excellent startup culture with BITS-TBI incubator and many successful alumni startups.", author: "Current Student", createdAt: new Date().toISOString() }] },
  { id: "q3", title: "Which college is better for CSE — DTU or VIT?", body: "Confused between the two. Any advice?", author: "Arjun P.", createdAt: new Date().toISOString(), answers: [] },
];

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const collegeId = searchParams.get("collegeId");
  const filtered = collegeId ? questions.filter((q) => q.collegeId === collegeId) : questions;
  return NextResponse.json({ questions: filtered });
}

export async function POST(req: NextRequest) {
  const user = getUserFromRequest(req);
  if (!user) return NextResponse.json({ error: "Login to post a question" }, { status: 401 });
  const { title, body, collegeId } = await req.json();
  if (!title || !body) return NextResponse.json({ error: "Title and body required" }, { status: 400 });
  const q: Question = { id: Date.now().toString(), title, body, author: user.name, collegeId, createdAt: new Date().toISOString(), answers: [] };
  questions.unshift(q);
  return NextResponse.json(q, { status: 201 });
}
