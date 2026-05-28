"use client";

import React, { useEffect, useState, useCallback, Suspense } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useSearchParams } from "next/navigation";
import PostCard from "@/components/PostCard";
import CreatePost from "@/components/CreatePost";

interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  cover: string;
  bio: string;
  location: string;
  workplace: string;
  joinedDate: string;
}

interface Friend {
  id: string;
  name: string;
  avatar: string;
}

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

function ProfileContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const profileId = searchParams.get("id") || user?.id || "1";
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [posts, setPosts] = useState<PostData[]>([]);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [loading, setLoading] = useState(true);
  const isOwnProfile = user?.id === profileId;

  const fetchData = useCallback(async () => {
    try {
      const [postsRes, friendsRes] = await Promise.all([
        fetch(`/api/posts?authorId=${profileId}`),
        fetch(`/api/friends?userId=${profileId}`),
      ]);
      const postsData = await postsRes.json();
      const friendsData = await friendsRes.json();
      setPosts(postsData);
      setFriends(friendsData);

      if (postsData.length > 0) {
        const author = postsData[0].author;
        setProfile({
          id: author.id,
          name: author.name,
          avatar: author.avatar,
          cover: `https://picsum.photos/seed/cover${author.id}/1200/400`,
          bio: "",
          location: "",
          workplace: "",
          joinedDate: "",
        });
      } else {
        const allPosts = await fetch("/api/posts").then((r) => r.json());
        const authorPost = allPosts.find(
          (p: PostData) => p.author.id === profileId
        );
        if (authorPost) {
          setProfile({
            id: authorPost.author.id,
            name: authorPost.author.name,
            avatar: authorPost.author.avatar,
            cover: `https://picsum.photos/seed/cover${profileId}/1200/400`,
            bio: "",
            location: "",
            workplace: "",
            joinedDate: "",
          });
        }
      }
    } finally {
      setLoading(false);
    }
  }, [profileId]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading || !profile) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-fb-blue border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="max-w-[940px] mx-auto">
      {/* Cover Photo */}
      <div className="relative h-[350px] bg-gradient-to-b from-gray-300 to-gray-100 rounded-b-lg overflow-hidden">
        <Image
          src={profile.cover}
          alt="Cover photo"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Profile Info */}
      <div className="relative px-4 pb-4">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-4 -mt-8 md:-mt-6">
          <div className="relative">
            <Image
              src={profile.avatar}
              alt={profile.name}
              width={168}
              height={168}
              className="rounded-full border-4 border-white shadow-lg"
            />
          </div>
          <div className="flex-1 text-center md:text-left pb-4">
            <h1 className="text-3xl font-bold">{profile.name}</h1>
            <p className="text-fb-dark-gray font-semibold">
              {friends.length} friend{friends.length !== 1 ? "s" : ""}
            </p>
            <div className="flex -space-x-2 justify-center md:justify-start mt-1">
              {friends.slice(0, 8).map((friend) => (
                <Image
                  key={friend.id}
                  src={friend.avatar}
                  alt={friend.name}
                  width={32}
                  height={32}
                  className="rounded-full border-2 border-white"
                />
              ))}
            </div>
          </div>
          <div className="flex gap-2 pb-4">
            {isOwnProfile ? (
              <>
                <button className="bg-fb-blue text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-fb-blue-hover flex items-center gap-1">
                  <span>+</span> Add to story
                </button>
                <button className="bg-fb-gray font-semibold px-4 py-2 rounded-lg text-sm hover:bg-fb-hover flex items-center gap-1">
                  ✏️ Edit profile
                </button>
              </>
            ) : (
              <>
                <button className="bg-fb-blue text-white font-semibold px-4 py-2 rounded-lg text-sm hover:bg-fb-blue-hover flex items-center gap-1">
                  👤 Add Friend
                </button>
                <button className="bg-fb-gray font-semibold px-4 py-2 rounded-lg text-sm hover:bg-fb-hover flex items-center gap-1">
                  💬 Message
                </button>
              </>
            )}
          </div>
        </div>

        <hr className="mt-2" />

        {/* Tabs */}
        <div className="flex gap-1 mt-1">
          {["Posts", "About", "Friends", "Photos", "Videos"].map((tab) => (
            <button
              key={tab}
              className={`px-4 py-3.5 text-sm font-semibold rounded-lg ${
                tab === "Posts"
                  ? "text-fb-blue border-b-[3px] border-fb-blue rounded-none"
                  : "text-fb-dark-gray hover:bg-fb-gray"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 px-4 pb-8">
        {/* Left Column - Intro & Friends */}
        <div className="lg:col-span-2 space-y-4">
          {/* Intro Card */}
          <div className="bg-white rounded-lg shadow p-4">
            <h2 className="text-xl font-bold mb-4">Intro</h2>
            {profile.bio && <p className="text-center text-sm mb-3">{profile.bio}</p>}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <span>🏢</span>
                <span>Works at <strong>Tech Company</strong></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span>🎓</span>
                <span>Studied at <strong>University</strong></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span>📍</span>
                <span>Lives in <strong>San Francisco</strong></span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span>🕐</span>
                <span>Joined January 2020</span>
              </div>
            </div>
          </div>

          {/* Friends Card */}
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold">Friends</h2>
                <p className="text-sm text-fb-dark-gray">{friends.length} friends</p>
              </div>
              <button className="text-fb-blue text-sm hover:underline">See all friends</button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {friends.slice(0, 9).map((friend) => (
                <div key={friend.id} className="text-center">
                  <Image
                    src={friend.avatar}
                    alt={friend.name}
                    width={100}
                    height={100}
                    className="rounded-lg w-full aspect-square object-cover"
                  />
                  <p className="text-xs font-semibold mt-1 truncate">{friend.name}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Posts */}
        <div className="lg:col-span-3 space-y-4">
          {isOwnProfile && <CreatePost onPostCreated={fetchData} />}
          {posts.map((post) => (
            <PostCard key={post.id} post={post} onUpdate={fetchData} />
          ))}
          {posts.length === 0 && (
            <div className="bg-white rounded-lg shadow p-8 text-center">
              <p className="text-fb-dark-gray">No posts yet</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-fb-blue border-t-transparent rounded-full" />
      </div>
    }>
      <ProfileContent />
    </Suspense>
  );
}
