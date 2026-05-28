"use client";

import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const { login } = useAuth();
  const [email, setEmail] = useState("john@example.com");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    const success = await login(email, password);
    if (!success) {
      setError("Invalid email or password. Try john@example.com / password123");
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-fb-gray flex items-center justify-center p-4">
      <div className="max-w-[980px] w-full flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
        {/* Left - Branding */}
        <div className="flex-1 text-center lg:text-left">
          <h1 className="text-fb-blue text-5xl lg:text-6xl font-bold -mb-2">facebook</h1>
          <p className="text-xl lg:text-2xl mt-4">
            Facebook helps you connect and share with the people in your life.
          </p>
        </div>

        {/* Right - Login Form */}
        <div className="w-full max-w-[396px]">
          <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-4 space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded">
                {error}
              </div>
            )}
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full border border-fb-border rounded-md px-4 py-3.5 text-[17px] focus:outline-none focus:border-fb-blue"
              required
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full border border-fb-border rounded-md px-4 py-3.5 text-[17px] focus:outline-none focus:border-fb-blue"
              required
            />
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-fb-blue text-white text-xl font-bold py-3 rounded-md hover:bg-fb-blue-hover transition-colors disabled:opacity-70"
            >
              {isLoading ? "Logging in..." : "Log In"}
            </button>
            <div className="text-center">
              <a href="#" className="text-fb-blue text-sm hover:underline">
                Forgotten password?
              </a>
            </div>
            <hr />
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => { setEmail("john@example.com"); setPassword("password123"); }}
                className="bg-fb-green text-white text-[17px] font-bold px-4 py-3 rounded-md hover:bg-fb-green-hover transition-colors"
              >
                Create new account
              </button>
            </div>
          </form>
          <p className="text-center text-sm mt-6">
            <strong>Create a Page</strong> for a celebrity, brand or business.
          </p>
        </div>
      </div>
    </div>
  );
}
