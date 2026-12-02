
"use client";

import { useState } from "react";
import { registerUser } from "../lib/auth/actions";

export default function RegisterPage() {
  const [codename, setCodename] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const result = await registerUser(codename, inviteCode);if (result.success) {
  window.location.href = "/dashboard";
}
      setMessage(result.message);
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#090d0b] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#111713] p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold tracking-[0.2em] text-green-400">
            CIVILIAN
          </h1>
          <p className="mt-3 text-sm text-gray-400">
            Private space. Trusted people.
          </p>
        </div>

        <h2 className="text-xl font-semibold">Join CIVILIAN</h2>
        <p className="mt-2 text-sm text-gray-400">
          Enter your codename and invitation code.
        </p>

        <form onSubmit={handleRegister} className="mt-7 space-y-5">
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Codename
            </label>
            <input
              value={codename}
              onChange={(e) => setCodename(e.target.value)}
              placeholder="Choose a codename"
              maxLength={24}
              required
              className="w-full rounded-lg border border-white/10 bg-[#090d0b] px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Invitation code
            </label>
            <input
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              placeholder="Enter your invite code"
              required
              className="w-full rounded-lg border border-white/10 bg-[#090d0b] px-4 py-3 outline-none focus:border-green-500"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-500 disabled:opacity-50"
          >
            {loading ? "Please wait..." : "Create account"}
          </button>
        </form>

        {message && (
          <p className="mt-5 text-center text-sm text-gray-300">
            {message}
          </p>
        )}

        <p className="mt-8 text-center text-xs text-gray-500">
          CIVILIAN · Private communication
        </p>
      </div>
    </main>
  );
}
