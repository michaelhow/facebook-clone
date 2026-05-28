"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

const menuItems = [
  { icon: "👥", label: "Friends", href: "/friends" },
  { icon: "💬", label: "Messenger", href: "/messenger" },
  { icon: "🕐", label: "Memories", href: "#" },
  { icon: "💾", label: "Saved", href: "#" },
  { icon: "👥", label: "Groups", href: "#" },
  { icon: "📺", label: "Video", href: "#" },
  { icon: "🏪", label: "Marketplace", href: "#" },
  { icon: "📰", label: "Feeds", href: "#" },
  { icon: "📅", label: "Events", href: "#" },
];

export default function LeftSidebar() {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="fixed left-0 top-14 w-[280px] h-[calc(100vh-56px)] overflow-y-auto p-2 hidden lg:block">
      <Link href="/profile" className="flex items-center gap-3 p-2 rounded-lg hover:bg-fb-hover transition-colors">
        <Image src={user.avatar} alt={user.name} width={36} height={36} className="rounded-full" />
        <span className="font-semibold text-sm">{user.name}</span>
      </Link>
      {menuItems.map((item) => (
        <Link
          key={item.label}
          href={item.href}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-fb-hover transition-colors"
        >
          <span className="text-2xl w-9 h-9 flex items-center justify-center">{item.icon}</span>
          <span className="text-sm font-medium">{item.label}</span>
        </Link>
      ))}
    </div>
  );
}
