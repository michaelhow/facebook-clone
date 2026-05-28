import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { generateId } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  const type = request.nextUrl.searchParams.get("type");

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  if (type === "requests") {
    const requests = db.friendRequests.getForUser(userId);
    const requestsWithUsers = requests.map((fr) => ({
      ...fr,
      fromUser: db.users.getById(fr.fromUserId),
    }));
    return NextResponse.json(requestsWithUsers);
  }

  if (type === "suggestions") {
    const friendIds = db.friendRequests.getFriends(userId);
    const pendingIds = db.friendRequests
      .getAll()
      .filter((fr) => fr.status === "pending" && (fr.fromUserId === userId || fr.toUserId === userId))
      .map((fr) => (fr.fromUserId === userId ? fr.toUserId : fr.fromUserId));

    const suggestions = db.users
      .getAll()
      .filter((u) => u.id !== userId && !friendIds.includes(u.id) && !pendingIds.includes(u.id));

    return NextResponse.json(suggestions);
  }

  const friendIds = db.friendRequests.getFriends(userId);
  const friends = friendIds.map((id) => db.users.getById(id)).filter(Boolean);
  return NextResponse.json(friends);
}

export async function POST(request: NextRequest) {
  const { fromUserId, toUserId, action, requestId } = await request.json();

  if (action === "accept") {
    const fr = db.friendRequests.accept(requestId);
    return NextResponse.json(fr);
  }

  if (action === "reject") {
    const fr = db.friendRequests.reject(requestId);
    return NextResponse.json(fr);
  }

  const fr = db.friendRequests.create({
    id: generateId(),
    fromUserId,
    toUserId,
    status: "pending",
    createdAt: new Date().toISOString(),
  });

  return NextResponse.json(fr);
}
