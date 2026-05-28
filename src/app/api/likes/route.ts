import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";

export async function POST(request: NextRequest) {
  const { postId, commentId, userId } = await request.json();

  if (commentId) {
    const post = db.posts.toggleCommentLike(postId, commentId, userId);
    if (!post) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true });
  }

  const post = db.posts.toggleLike(postId, userId);
  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json({ success: true, likes: post.likes });
}
