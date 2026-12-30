
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const router = useRouter();
  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const supabase = createClient();

      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        setMessage("Check your email to confirm your account! 💌");
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        router.push("/dashboard");
        router.refresh();
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }



async function resetPassword() {
  const supabase = createClient();

  if (!email) {
    setMessage("Enter your email address first.");
    return;
  }

  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });

  setMessage(
    error
      ? error.message
      : "Password reset instructions sent to your email! 💌"
  );
}


  return (
    <main className="min-h-screen flex items-center justify-center bg-[#fff3f6] px-5 py-12">
      <section className="w-full max-w-md rounded-[2rem] border border-[#f3d5df] bg-white p-8 text-center shadow-xl">
        <div className="mb-3 text-4xl">🎀</div>

        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#bd8197]">
          The Year of Becoming
        </p>

        <h1 className="mt-3 font-serif text-5xl text-[#9d627b]">
          LIFE HQ
        </h1>

        <p className="mt-3 text-sm text-[#987b87]">
          Pretty plans. Big dreams. Soft life. Strong goals.
        </p>

        <div className="my-8 flex rounded-full bg-[#fff1f5] p-1">
          <button
            onClick={() => setMode("login")}
            className={`flex-1 rounded-full py-3 text-sm ${
              mode === "login"
                ? "bg-[#d99bb2] text-white"
                : "text-[#9d627b]"
            }`}
          >
            Sign In
          </button>

          <button
            onClick={() => setMode("signup")}
            className={`flex-1 rounded-full py-3 text-sm ${
              mode === "signup"
                ? "bg-[#d99bb2] text-white"
                : "text-[#9d627b]"
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <label className="block text-sm text-[#805c6c]">
            Email Address
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-[#efd5df] bg-[#fffafb] p-4 outline-none focus:border-[#d99bb2]"
            />
          </label>

          <label className="block text-sm text-[#805c6c]">
            Password
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-2 w-full rounded-xl border border-[#efd5df] bg-[#fffafb] p-4 outline-none focus:border-[#d99bb2]"
            />
          </label>

          {mode === "login" && (
            <button
              type="button"
              onClick={resetPassword}
              className="text-sm text-[#b77994] underline"
            >
              Forgot password?
            </button>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#d99bb2] py-4 font-semibold text-white shadow-md transition hover:bg-[#c7839e] disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Enter LIFE HQ"
                : "Create My Account"}
          </button>
        </form>

        {message && (
          <p className="mt-5 rounded-xl bg-[#fff1f5] p-3 text-sm text-[#9d627b]">
            {message}
          </p>
        )}

        <p className="mt-8 text-xs text-[#b49aa5]">
          Your next chapter starts here. ♡
        </p>
      </section>
    </main>
  );
}
