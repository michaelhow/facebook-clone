"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [showMenu, setShowMenu] = useState(false);

  if (!user) return null;

  const navItems = [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/friends", icon: FriendsIcon, label: "Friends" },
    { href: "/messenger", icon: MessengerIcon, label: "Messenger" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50 h-14">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between h-full px-4">
        {/* Left - Logo & Search */}
        <div className="flex items-center gap-2">
          <Link href="/" className="text-fb-blue text-3xl font-bold">f</Link>
          <div className="relative hidden md:block">
            <input
              type="text"
              placeholder="Search Facebook"
              className="bg-fb-gray rounded-full py-2.5 pl-10 pr-4 w-60 text-sm focus:outline-none focus:ring-2 focus:ring-fb-blue"
            />
            <svg className="absolute left-3 top-3 w-4 h-4 text-fb-dark-gray" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        {/* Center - Navigation */}
        <div className="flex items-center gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-center w-24 h-12 rounded-lg transition-colors ${
                pathname === item.href
                  ? "text-fb-blue border-b-[3px] border-fb-blue rounded-none"
                  : "text-fb-dark-gray hover:bg-fb-hover"
              }`}
              title={item.label}
            >
              <item.icon active={pathname === item.href} />
            </Link>
          ))}
        </div>

        {/* Right - Profile & Menu */}
        <div className="flex items-center gap-2">
          <Link
            href="/profile"
            className="flex items-center gap-2 hover:bg-fb-hover rounded-full py-1 px-2 transition-colors"
          >
            <Image
              src={user.avatar}
              alt={user.name}
              width={32}
              height={32}
              className="rounded-full"
            />
            <span className="text-sm font-semibold hidden lg:block">{user.name.split(" ")[0]}</span>
          </Link>
          <div className="relative">
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="w-10 h-10 bg-fb-gray rounded-full flex items-center justify-center hover:bg-fb-hover transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </button>
            {showMenu && (
              <div className="absolute right-0 top-12 w-72 bg-white rounded-lg shadow-xl border p-2">
                <Link
                  href="/profile"
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-fb-gray transition-colors"
                  onClick={() => setShowMenu(false)}
                >
                  <Image src={user.avatar} alt={user.name} width={36} height={36} className="rounded-full" />
                  <div>
                    <p className="font-semibold text-sm">{user.name}</p>
                    <p className="text-xs text-fb-dark-gray">See your profile</p>
                  </div>
                </Link>
                <hr className="my-2" />
                <button
                  onClick={() => { logout(); setShowMenu(false); }}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-fb-gray transition-colors w-full text-left"
                >
                  <div className="w-9 h-9 bg-fb-gray rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 001 1h12a1 1 0 001-1V4a1 1 0 00-1-1H3zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="font-semibold text-sm">Log Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

function HomeIcon({ active }: { active: boolean }) {
  return (
    <svg className="w-7 h-7" fill={active ? "currentColor" : "none"} stroke={active ? "none" : "currentColor"} strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  );
}

function FriendsIcon({ active }: { active: boolean }) {
  return (
    <svg className="w-7 h-7" fill={active ? "currentColor" : "none"} stroke={active ? "none" : "currentColor"} strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

function MessengerIcon({ active }: { active: boolean }) {
  return (
    <svg className="w-7 h-7" fill={active ? "currentColor" : "none"} stroke={active ? "none" : "currentColor"} strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
    </svg>
  );
}
