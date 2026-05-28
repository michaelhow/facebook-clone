import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { generateId } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const userId = request.nextUrl.searchParams.get("userId");
  const conversationId = request.nextUrl.searchParams.get("conversationId");

  if (conversationId) {
    const conv = db.conversations.getById(conversationId);
    if (!conv) {
      return NextResponse.json({ error: "Conversation not found" }, { status: 404 });
    }
    const participants = conv.participants.map((id) => db.users.getById(id));
    return NextResponse.json({ ...conv, participantUsers: participants });
  }

  if (!userId) {
    return NextResponse.json({ error: "userId required" }, { status: 400 });
  }

  const convs = db.conversations.getForUser(userId);
  const convsWithUsers = convs.map((conv) => ({
    ...conv,
    participantUsers: conv.participants.map((id) => db.users.getById(id)),
  }));

  return NextResponse.json(convsWithUsers);
}

export async function POST(request: NextRequest) {
  const { senderId, receiverId, content } = await request.json();

  let conv = db.conversations.getByParticipants(senderId, receiverId);

  const message = {
    id: generateId(),
    senderId,
    receiverId,
    content,
    createdAt: new Date().toISOString(),
    read: false,
  };

  if (!conv) {
    conv = db.conversations.create({
      id: generateId(),
      participants: [senderId, receiverId],
      messages: [message],
      lastMessage: message,
    });
  } else {
    db.conversations.addMessage(conv.id, message);
  }

  return NextResponse.json({ message, conversationId: conv.id });
}
