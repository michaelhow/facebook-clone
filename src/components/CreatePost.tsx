"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

interface CreatePostProps {
  onPostCreated: () => void;
}

export default function CreatePost({ onPostCreated }: CreatePostProps) {
  const { user } = useAuth();
  const [content, setContent] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  if (!user) return null;

  const handleSubmit = async () => {
    if (!content.trim()) return;
    setIsPosting(true);
    try {
      await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorId: user.id, content }),
      });
      setContent("");
      setShowModal(false);
      onPostCreated();
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center gap-3">
          <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full" />
          <button
            onClick={() => setShowModal(true)}
            className="flex-1 bg-fb-gray rounded-full py-2.5 px-4 text-left text-fb-dark-gray hover:bg-fb-hover transition-colors text-sm"
          >
            What&apos;s on your mind, {user.name.split(" ")[0]}?
          </button>
        </div>
        <hr className="my-3" />
        <div className="flex justify-around">
          <button className="flex items-center gap-2 py-2 px-4 rounded-lg hover:bg-fb-gray transition-colors text-sm font-semibold text-fb-dark-gray">
            <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            Live video
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 py-2 px-4 rounded-lg hover:bg-fb-gray transition-colors text-sm font-semibold text-fb-dark-gray"
          >
            <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
            </svg>
            Photo/video
          </button>
          <button className="flex items-center gap-2 py-2 px-4 rounded-lg hover:bg-fb-gray transition-colors text-sm font-semibold text-fb-dark-gray">
            <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 100-2 1 1 0 000 2zm7-1a1 1 0 11-2 0 1 1 0 012 0zm-.464 5.535a1 1 0 10-1.415-1.414 3 3 0 01-4.242 0 1 1 0 00-1.415 1.414 5 5 0 007.072 0z" clipRule="evenodd" />
            </svg>
            Feeling/activity
          </button>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-lg shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div />
              <h2 className="text-xl font-bold">Create post</h2>
              <button
                onClick={() => setShowModal(false)}
                className="w-9 h-9 bg-fb-gray rounded-full flex items-center justify-center hover:bg-fb-hover"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4">
                <Image src={user.avatar} alt={user.name} width={40} height={40} className="rounded-full" />
                <div>
                  <p className="font-semibold text-sm">{user.name}</p>
                  <span className="text-xs bg-fb-gray px-2 py-0.5 rounded font-semibold text-fb-dark-gray">Public</span>
                </div>
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder={`What's on your mind, ${user.name.split(" ")[0]}?`}
                className="w-full resize-none border-none outline-none text-lg placeholder-fb-dark-gray min-h-[150px]"
                autoFocus
              />
            </div>
            <div className="p-4">
              <button
                onClick={handleSubmit}
                disabled={!content.trim() || isPosting}
                className="w-full bg-fb-blue text-white font-semibold py-2 rounded-lg hover:bg-fb-blue-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isPosting ? "Posting..." : "Post"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
