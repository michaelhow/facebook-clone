"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { timeAgo } from "@/lib/utils";

interface Author {
  id: string;
  name: string;
  avatar: string;
}

interface CommentData {
  id: string;
  postId: string;
  authorId: string;
  content: string;
  createdAt: string;
  likes: string[];
  author: Author;
}

interface PostData {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  createdAt: string;
  likes: string[];
  comments: CommentData[];
  author: Author;
}

interface PostCardProps {
  post: PostData;
  onUpdate: () => void;
}

export default function PostCard({ post, onUpdate }: PostCardProps) {
  const { user } = useAuth();
  const [showComments, setShowComments] = useState(post.comments.length > 0);
  const [commentText, setCommentText] = useState("");
  const [isLiked, setIsLiked] = useState(user ? post.likes.includes(user.id) : false);
  const [likeCount, setLikeCount] = useState(post.likes.length);

  if (!user) return null;

  const handleLike = async () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
    await fetch("/api/likes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id, userId: user.id }),
    });
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;
    await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ postId: post.id, authorId: user.id, content: commentText }),
    });
    setCommentText("");
    onUpdate();
  };

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Post Header */}
      <div className="flex items-center gap-3 p-4">
        <Link href={`/profile?id=${post.author.id}`}>
          <Image src={post.author.avatar} alt={post.author.name} width={40} height={40} className="rounded-full cursor-pointer hover:brightness-95" />
        </Link>
        <div className="flex-1">
          <Link href={`/profile?id=${post.author.id}`} className="font-semibold text-sm hover:underline">
            {post.author.name}
          </Link>
          <p className="text-xs text-fb-dark-gray">{timeAgo(post.createdAt)} · 🌎</p>
        </div>
        <button className="w-9 h-9 rounded-full hover:bg-fb-gray flex items-center justify-center">
          <svg className="w-5 h-5 text-fb-dark-gray" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z" />
          </svg>
        </button>
      </div>

      {/* Post Content */}
      <div className="px-4 pb-2">
        <p className="text-[15px] whitespace-pre-wrap">{post.content}</p>
      </div>

      {/* Post Image */}
      {post.image && (
        <div className="relative w-full aspect-[4/3] bg-gray-100">
          <Image src={post.image} alt="Post image" fill className="object-cover" />
        </div>
      )}

      {/* Like & Comment Counts */}
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-1">
          {likeCount > 0 && (
            <>
              <span className="w-5 h-5 bg-fb-blue rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                </svg>
              </span>
              <span className="text-sm text-fb-dark-gray">{likeCount}</span>
            </>
          )}
        </div>
        {post.comments.length > 0 && (
          <button onClick={() => setShowComments(!showComments)} className="text-sm text-fb-dark-gray hover:underline">
            {post.comments.length} comment{post.comments.length !== 1 ? "s" : ""}
          </button>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex border-t border-b mx-4">
        <button
          onClick={handleLike}
          className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg my-1 hover:bg-fb-gray transition-colors text-sm font-semibold ${
            isLiked ? "text-fb-blue" : "text-fb-dark-gray"
          }`}
        >
          <svg className="w-5 h-5" fill={isLiked ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
          </svg>
          Like
        </button>
        <button
          onClick={() => setShowComments(true)}
          className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg my-1 hover:bg-fb-gray transition-colors text-sm font-semibold text-fb-dark-gray"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Comment
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg my-1 hover:bg-fb-gray transition-colors text-sm font-semibold text-fb-dark-gray">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share
        </button>
      </div>

      {/* Comments Section */}
      {showComments && (
        <div className="p-4">
          {post.comments.map((comment) => (
            <div key={comment.id} className="flex gap-2 mb-3">
              <Link href={`/profile?id=${comment.author.id}`}>
                <Image src={comment.author.avatar} alt={comment.author.name} width={32} height={32} className="rounded-full" />
              </Link>
              <div>
                <div className="bg-fb-gray rounded-2xl px-3 py-2">
                  <Link href={`/profile?id=${comment.author.id}`} className="font-semibold text-[13px] hover:underline">
                    {comment.author.name}
                  </Link>
                  <p className="text-sm">{comment.content}</p>
                </div>
                <div className="flex items-center gap-3 mt-1 ml-3">
                  <button className="text-xs font-semibold text-fb-dark-gray hover:underline">Like</button>
                  <button className="text-xs font-semibold text-fb-dark-gray hover:underline">Reply</button>
                  <span className="text-xs text-fb-dark-gray">{timeAgo(comment.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Add Comment */}
          <div className="flex items-center gap-2 mt-2">
            <Image src={user.avatar} alt={user.name} width={32} height={32} className="rounded-full" />
            <div className="flex-1 relative">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleComment()}
                placeholder="Write a comment..."
                className="w-full bg-fb-gray rounded-full py-2 px-4 pr-10 text-sm focus:outline-none"
              />
              <button
                onClick={handleComment}
                disabled={!commentText.trim()}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-fb-blue disabled:text-gray-300"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
