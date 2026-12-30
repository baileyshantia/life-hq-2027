
"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (password.length < 6) {
      setMessage("Your password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Your passwords do not match.");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) throw error;

      setMessage("Your password has been updated! 🎀");
      setPassword("");
      setConfirmPassword("");
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to update your password."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fff3f6] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-[#f3d5df] bg-white p-8 text-center shadow-xl">
        <div className="mb-3 text-4xl">🎀</div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#bd8197]">
          THE YEAR OF BECOMING
        </p>
        <h1 className="mt-3 font-serif text-4xl text-[#9d627b]">
          New Password
        </h1>
        <p className="mt-3 text-sm text-[#987b87]">
          Create a new password for your LIFE HQ account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-4 text-left">
          <label className="block text-sm text-[#805c6c]">
            New Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#efd5df] bg-[#fffafb] p-4 outline-none"
              placeholder="At least 6 characters"
            />
          </label>

          <label className="block text-sm text-[#805c6c]">
            Confirm New Password
            <input
              type="password"
              required
              minLength={6}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-[#efd5df] bg-[#fffafb] p-4 outline-none"
              placeholder="Enter your password again"
            />
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#d99bb2] py-4 font-semibold text-white shadow-md disabled:opacity-60"
          >
            {loading ? "Saving..." : "Save New Password"}
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-xl bg-[#fff1f5] p-3 text-sm text-[#9d627b]">
            {message}
          </p>
        )}

        <a
          href="/"
          className="mt-6 inline-block text-sm text-[#b77994] underline"
        >
          Back to Sign In
        </a>
      </section>
    </main>
  );
}
