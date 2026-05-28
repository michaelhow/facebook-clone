import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/store";
import { generateId } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const authorId = request.nextUrl.searchParams.get("authorId");
  const posts = authorId ? db.posts.getByAuthor(authorId) : db.posts.getAll();

  const postsWithAuthors = posts.map((post) => ({
    ...post,
    author: db.users.getById(post.authorId),
    comments: post.comments.map((comment) => ({
      ...comment,
      author: db.users.getById(comment.authorId),
    })),
  }));

  return NextResponse.json(postsWithAuthors);
}

export async function POST(request: NextRequest) {
  const { authorId, content, image } = await request.json();

  const post = db.posts.create({
    id: generateId(),
    authorId,
    content,
    image,
    createdAt: new Date().toISOString(),
    likes: [],
    comments: [],
  });

  const author = db.users.getById(post.authorId);
  return NextResponse.json({ ...post, author });
}
