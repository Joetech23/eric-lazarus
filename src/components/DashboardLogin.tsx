"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";
import { Loader2, Lock } from "lucide-react";

export default function DashboardLogin() {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "loading">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");

    const res = await fetch("/api/dashboard/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      setError("Incorrect password. Please try again.");
      setStatus("idle");
      return;
    }

    window.location.reload();
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-navy px-6">
      <div className="w-full max-w-sm rounded-3xl bg-white p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/images/logo.png"
            alt="Eric Lazarus Ltd"
            width={56}
            height={56}
            className="rounded-lg"
          />
          <h1 className="mt-4 text-xl font-extrabold text-navy">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Enter the password to view applicants.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4">
          <div className="relative">
            <Lock
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={18}
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-xl border border-gray-200 pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange"
              autoFocus
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full justify-center disabled:opacity-60"
          >
            {status === "loading" && (
              <Loader2 className="animate-spin" size={18} />
            )}
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}
