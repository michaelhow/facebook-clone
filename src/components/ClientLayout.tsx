"use client";

import React from "react";
import { useAuth } from "@/context/AuthContext";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar";
import LoginPage from "@/app/login/LoginPage";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  const pathname = usePathname();

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const isMessenger = pathname === "/messenger";

  return (
    <>
      <Navbar />
      <main className={isMessenger ? "pt-14" : "pt-14"}>
        {children}
      </main>
    </>
  );
}
