import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { generateId } from "@/lib/utils";

export async function POST(request: NextRequest) {
  const { postId, authorId, content } = await request.json();

  const comment = {
    id: generateId(),
    postId,
    authorId,
    content,
    createdAt: new Date().toISOString(),
    likes: [] as string[],
  };

  const post = db.posts.addComment(postId, comment);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const author = db.users.getById(authorId);
  return NextResponse.json({ ...comment, author });
}
