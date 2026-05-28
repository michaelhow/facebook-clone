"use client";

import React, { useEffect, useState, useCallback } from "react";
import CreatePost from "@/components/CreatePost";
import PostCard from "@/components/PostCard";
import LeftSidebar from "@/components/LeftSidebar";
import RightSidebar from "@/components/RightSidebar";

interface PostData {
  id: string;
  authorId: string;
  content: string;
  image?: string;
  createdAt: string;
  likes: string[];
  comments: Array<{
    id: string;
    postId: string;
    authorId: string;
    content: string;
    createdAt: string;
    likes: string[];
    author: { id: string; name: string; avatar: string };
  }>;
  author: { id: string; name: string; avatar: string };
}

export default function Home() {
  const [posts, setPosts] = useState<PostData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="flex">
      <LeftSidebar />
      <div className="flex-1 max-w-[680px] mx-auto px-4 py-4 lg:ml-[280px] xl:mr-[280px]">
        <div className="space-y-4">
          <CreatePost onPostCreated={fetchPosts} />
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin w-8 h-8 border-4 border-fb-blue border-t-transparent rounded-full" />
            </div>
          ) : (
            posts.map((post) => (
              <PostCard key={post.id} post={post} onUpdate={fetchPosts} />
            ))
          )}
        </div>
      </div>
      <RightSidebar />
    </div>
  );
}
