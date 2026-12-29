
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  if (error || !data?.claims) {
    redirect("/");
  }

  return (
    <main className="min-h-screen bg-[#fff3f6] p-8">
      <div className="mx-auto max-w-4xl rounded-3xl bg-white p-8 shadow-xl">
        <p className="text-3xl">🎀</p>
        <h1 className="mt-4 text-4xl text-[#9d627b]">
          Welcome to LIFE HQ!
        </h1>
        <p className="mt-3 text-[#805c6c]">
          Your Year of Becoming starts here.
        </p>
      </div>
    </main>
  );
}
