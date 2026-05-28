"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";

interface FriendRequest {
  id: string;
  fromUserId: string;
  fromUser: { id: string; name: string; avatar: string; cover?: string };
  createdAt: string;
}

interface UserSuggestion {
  id: string;
  name: string;
  avatar: string;
}

export default function FriendsPage() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [suggestions, setSuggestions] = useState<UserSuggestion[]>([]);
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!user) return;
    fetch(`/api/friends?userId=${user.id}&type=requests`)
      .then((r) => r.json())
      .then(setRequests);
    fetch(`/api/friends?userId=${user.id}&type=suggestions`)
      .then((r) => r.json())
      .then(setSuggestions);
  }, [user]);

  const handleAction = async (requestId: string, action: string) => {
    await fetch("/api/friends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, requestId }),
    });
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
  };

  const handleAddFriend = async (toUserId: string) => {
    if (!user) return;
    await fetch("/api/friends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fromUserId: user.id, toUserId }),
    });
    setSentRequests((prev) => new Set(prev).add(toUserId));
  };

  return (
    <div className="max-w-[940px] mx-auto px-4 py-6">
      {/* Friend Requests */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold">Friend Requests</h1>
          <button className="text-fb-blue hover:underline text-sm">See all</button>
        </div>
        {requests.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <p className="text-fb-dark-gray">No pending friend requests</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {requests.map((req) => (
              <div key={req.id} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="relative h-48 bg-gray-200">
                  <Image
                    src={req.fromUser.avatar}
                    alt={req.fromUser.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <h3 className="font-semibold">{req.fromUser.name}</h3>
                  <p className="text-xs text-fb-dark-gray mb-3">1 mutual friend</p>
                  <button
                    onClick={() => handleAction(req.id, "accept")}
                    className="w-full bg-fb-blue text-white font-semibold py-2 rounded-md text-sm hover:bg-fb-blue-hover mb-2"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => handleAction(req.id, "reject")}
                    className="w-full bg-fb-gray font-semibold py-2 rounded-md text-sm hover:bg-fb-hover"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* People You May Know */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">People You May Know</h2>
          <button className="text-fb-blue hover:underline text-sm">See all</button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {suggestions.map((person) => (
            <div key={person.id} className="bg-white rounded-lg shadow overflow-hidden">
              <div className="relative h-48 bg-gray-200">
                <Image
                  src={person.avatar}
                  alt={person.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-3">
                <h3 className="font-semibold">{person.name}</h3>
                <p className="text-xs text-fb-dark-gray mb-3">1 mutual friend</p>
                {sentRequests.has(person.id) ? (
                  <button
                    disabled
                    className="w-full bg-fb-gray font-semibold py-2 rounded-md text-sm text-fb-dark-gray"
                  >
                    Request Sent
                  </button>
                ) : (
                  <button
                    onClick={() => handleAddFriend(person.id)}
                    className="w-full bg-blue-100 text-fb-blue font-semibold py-2 rounded-md text-sm hover:bg-blue-200 mb-2"
                  >
                    Add Friend
                  </button>
                )}
                <button className="w-full bg-fb-gray font-semibold py-2 rounded-md text-sm hover:bg-fb-hover">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
