"use client";

import React, { useEffect, useState, useRef, useCallback, Suspense } from "react";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { useSearchParams } from "next/navigation";
import { timeAgo } from "@/lib/utils";

interface UserData {
  id: string;
  name: string;
  avatar: string;
}

interface MessageData {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  createdAt: string;
  read: boolean;
}

interface ConversationData {
  id: string;
  participants: string[];
  participantUsers: UserData[];
  lastMessage?: MessageData;
  messages: MessageData[];
}

function MessengerContent() {
  const { user } = useAuth();
  const searchParams = useSearchParams();
  const targetUserId = searchParams.get("userId");
  const [conversations, setConversations] = useState<ConversationData[]>([]);
  const [activeConv, setActiveConv] = useState<ConversationData | null>(null);
  const [messageText, setMessageText] = useState("");
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const fetchConversations = useCallback(async () => {
    if (!user) return;
    try {
      const res = await fetch(`/api/messages?userId=${user.id}`);
      const data: ConversationData[] = await res.json();
      setConversations(data);

      if (targetUserId) {
        const existing = data.find((c) =>
          c.participants.includes(targetUserId)
        );
        if (existing) {
          setActiveConv(existing);
        } else {
          const friendRes = await fetch(`/api/friends?userId=${user.id}`);
          const friends: UserData[] = await friendRes.json();
          const targetUser = friends.find((f) => f.id === targetUserId);
          if (targetUser) {
            setActiveConv({
              id: "new",
              participants: [user.id, targetUserId],
              participantUsers: [
                { id: user.id, name: user.name, avatar: user.avatar },
                targetUser,
              ],
              messages: [],
            });
          }
        }
      } else if (data.length > 0 && !activeConv) {
        setActiveConv(data[0]);
      }
    } finally {
      setLoading(false);
    }
  }, [user, targetUserId, activeConv]);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConv?.messages]);

  const getOtherUser = (conv: ConversationData): UserData => {
    return conv.participantUsers.find((u) => u.id !== user?.id) || conv.participantUsers[0];
  };

  const handleSend = async () => {
    if (!messageText.trim() || !user || !activeConv) return;

    const otherUser = getOtherUser(activeConv);
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        senderId: user.id,
        receiverId: otherUser.id,
        content: messageText,
      }),
    });
    const data = await res.json();

    const newMessage: MessageData = data.message;
    setActiveConv((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        id: data.conversationId,
        messages: [...prev.messages, newMessage],
        lastMessage: newMessage,
      };
    });

    setMessageText("");
    fetchConversations();
  };

  if (!user) return null;

  return (
    <div className="flex h-[calc(100vh-56px)]">
      {/* Conversations List */}
      <div className="w-[360px] bg-white border-r flex flex-col">
        <div className="p-4">
          <h1 className="text-2xl font-bold">Chats</h1>
          <div className="mt-3 relative">
            <input
              type="text"
              placeholder="Search Messenger"
              className="w-full bg-fb-gray rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none"
            />
            <svg className="absolute left-3 top-2.5 w-4 h-4 text-fb-dark-gray" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="flex justify-center py-8">
              <div className="animate-spin w-6 h-6 border-3 border-fb-blue border-t-transparent rounded-full" />
            </div>
          ) : (
            conversations.map((conv) => {
              const other = getOtherUser(conv);
              const isActive = activeConv?.id === conv.id;
              return (
                <button
                  key={conv.id}
                  onClick={() => setActiveConv(conv)}
                  className={`w-full flex items-center gap-3 p-3 hover:bg-fb-gray transition-colors text-left ${
                    isActive ? "bg-blue-50" : ""
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <Image src={other.avatar} alt={other.name} width={48} height={48} className="rounded-full" />
                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm truncate">{other.name}</p>
                    {conv.lastMessage && (
                      <p className="text-xs text-fb-dark-gray truncate">
                        {conv.lastMessage.senderId === user.id ? "You: " : ""}
                        {conv.lastMessage.content} · {timeAgo(conv.lastMessage.createdAt)}
                      </p>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Chat Area */}
      {activeConv ? (
        <div className="flex-1 flex flex-col bg-white">
          {/* Chat Header */}
          <div className="flex items-center gap-3 p-3 border-b shadow-sm">
            <div className="relative">
              <Image
                src={getOtherUser(activeConv).avatar}
                alt={getOtherUser(activeConv).name}
                width={40}
                height={40}
                className="rounded-full"
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-sm">{getOtherUser(activeConv).name}</p>
              <p className="text-xs text-green-500">Active now</p>
            </div>
            <div className="flex gap-2">
              <button className="w-9 h-9 rounded-full hover:bg-fb-gray flex items-center justify-center text-fb-blue">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
              </button>
              <button className="w-9 h-9 rounded-full hover:bg-fb-gray flex items-center justify-center text-fb-blue">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {activeConv.messages.map((msg) => {
              const isMine = msg.senderId === user.id;
              return (
                <div key={msg.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
                  {!isMine && (
                    <Image
                      src={getOtherUser(activeConv).avatar}
                      alt=""
                      width={28}
                      height={28}
                      className="rounded-full mr-2 self-end"
                    />
                  )}
                  <div
                    className={`max-w-[60%] px-3 py-2 rounded-2xl text-sm ${
                      isMine
                        ? "bg-fb-blue text-white rounded-br-sm"
                        : "bg-fb-gray text-black rounded-bl-sm"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          <div className="p-3 border-t">
            <div className="flex items-center gap-2">
              <button className="w-9 h-9 rounded-full hover:bg-fb-gray flex items-center justify-center text-fb-blue flex-shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd" />
                </svg>
              </button>
              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Aa"
                className="flex-1 bg-fb-gray rounded-full py-2 px-4 text-sm focus:outline-none"
              />
              <button
                onClick={handleSend}
                disabled={!messageText.trim()}
                className="w-9 h-9 rounded-full flex items-center justify-center text-fb-blue disabled:text-gray-300 flex-shrink-0"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center bg-white">
          <div className="text-center">
            <div className="w-20 h-20 bg-fb-gray rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-fb-dark-gray" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
              </svg>
            </div>
            <h2 className="text-xl font-bold">Select a conversation</h2>
            <p className="text-fb-dark-gray text-sm mt-1">Choose from your existing conversations or start a new one.</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default function MessengerPage() {
  return (
    <Suspense fallback={
      <div className="flex justify-center py-20">
        <div className="animate-spin w-8 h-8 border-4 border-fb-blue border-t-transparent rounded-full" />
      </div>
    }>
      <MessengerContent />
    </Suspense>
  );
}
