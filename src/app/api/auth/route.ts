import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";

export async function POST(request: NextRequest) {
  const { email, password } = await request.json();
  const user = db.users.getByEmail(email);

  if (user && user.password === password) {
    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, avatar: user.avatar },
    });
  }

  return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
}
