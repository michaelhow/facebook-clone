"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

interface FriendRequest {
  id: string;
  fromUserId: string;
  fromUser: { id: string; name: string; avatar: string };
}

interface Contact {
  id: string;
  name: string;
  avatar: string;
}

export default function RightSidebar() {
  const { user } = useAuth();
  const [requests, setRequests] = useState<FriendRequest[]>([]);
  const [contacts, setContacts] = useState<Contact[]>([]);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/friends?userId=${user.id}&type=requests`)
      .then((r) => r.json())
      .then(setRequests);
    fetch(`/api/friends?userId=${user.id}`)
      .then((r) => r.json())
      .then(setContacts);
  }, [user]);

  if (!user) return null;

  const handleFriendAction = async (requestId: string, action: string) => {
    await fetch("/api/friends", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, requestId }),
    });
    setRequests((prev) => prev.filter((r) => r.id !== requestId));
  };

  return (
    <div className="fixed right-0 top-14 w-[280px] h-[calc(100vh-56px)] overflow-y-auto p-4 hidden xl:block">
      {/* Friend Requests */}
      {requests.length > 0 && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-[17px] font-semibold text-fb-dark-gray">Friend Requests</h3>
            <Link href="/friends" className="text-fb-blue text-sm hover:underline">See all</Link>
          </div>
          {requests.slice(0, 2).map((req) => (
            <div key={req.id} className="flex items-center gap-3 p-2 rounded-lg">
              <Image src={req.fromUser.avatar} alt={req.fromUser.name} width={48} height={48} className="rounded-full" />
              <div className="flex-1">
                <p className="font-semibold text-sm">{req.fromUser.name}</p>
                <div className="flex gap-2 mt-1">
                  <button
                    onClick={() => handleFriendAction(req.id, "accept")}
                    className="bg-fb-blue text-white text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-fb-blue-hover"
                  >
                    Confirm
                  </button>
                  <button
                    onClick={() => handleFriendAction(req.id, "reject")}
                    className="bg-fb-gray text-xs font-semibold px-3 py-1.5 rounded-md hover:bg-fb-hover"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <hr className="my-3" />

      {/* Contacts */}
      <h3 className="text-[17px] font-semibold text-fb-dark-gray mb-2">Contacts</h3>
      {contacts.map((contact) => (
        <Link
          key={contact.id}
          href={`/messenger?userId=${contact.id}`}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-fb-hover transition-colors"
        >
          <div className="relative">
            <Image src={contact.avatar} alt={contact.name} width={36} height={36} className="rounded-full" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
          </div>
          <span className="text-sm font-medium">{contact.name}</span>
        </Link>
      ))}
    </div>
  );
}
