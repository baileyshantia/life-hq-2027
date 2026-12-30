
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const initialHabits = [
  "Drink 8 glasses of water",
  "Bible study & prayer",
  "Read 10 minutes",
  "Move my body",
  "Self-care",
];

export default function DashboardContent() {
  const router = useRouter();
  const [tasks, setTasks] = useState<string[]>([]);
  const [newTask, setNewTask] = useState("");
  const [habits, setHabits] = useState<boolean[]>([
    false, false, false, false, false,
  ]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [syncStatus, setSyncStatus] = useState("Connecting...");const [budget, setBudget] = useState({
  paycheck: "1300",
  emergencyFund: "0",
  emergencyGoal: "500",
  houseSavings: "0",
  checkingCushion: "0",
});
const [bills, setBills] = useState([
  { name: "Car Note", amount: 576, paid: false },
  { name: "Car Insurance", amount: 243, paid: false },
  { name: "Phone", amount: 133, paid: false },
  { name: "Storage", amount: 75, paid: false },
  { name: "Daycare", amount: 313, paid: false },
  { name: "Credit Card", amount: 25, paid: false },
  { name: "Student Loans", amount: 240, paid: false },
  { name: "Subscriptions", amount: 50, paid: false },
  { name: "Gas", amount: 30, paid: false },
]);
  useEffect(() => {
    let cancelled = false;

    async function loadData() {
    const supabase = createClient();

try {
        const { data: userData, error: userError } =
          await supabase.auth.getUser();

        if (userError) throw userError;
        if (!userData.user) {
          router.replace("/");
          return;
        }

        const id = userData.user.id;

        const { data, error } = await supabase
          .from("lifehq_data")
          .select("tasks, habits")
          .eq("user_id", id)
          .maybeSingle();

        if (error) throw error;
        if (cancelled) return;

        setUserId(id);

        if (data) {
          setTasks(Array.isArray(data.tasks) ? data.tasks : []);
          setHabits(
            Array.isArray(data.habits) && data.habits.length === 5
              ? data.habits
              : [false, false, false, false, false]
          );
        } else {
          let localTasks: string[] = [];
          let localHabits = [false, false, false, false, false];

          try {
            const savedTasks = localStorage.getItem("lifehq-tasks");
            const savedHabits = localStorage.getItem("lifehq-habits");

            if (savedTasks) {
              const parsed = JSON.parse(savedTasks);
              if (Array.isArray(parsed)) localTasks = parsed;
            }

            if (savedHabits) {
              const parsed = JSON.parse(savedHabits);
              if (Array.isArray(parsed) && parsed.length === 5) {
                localHabits = parsed;
              }
            }
          } catch {
            // Start with empty data if browser storage is unreadable.
          }

          setTasks(localTasks);
          setHabits(localHabits);

          const { error: saveError } = await supabase
            .from("lifehq_data")
            .upsert({
              user_id: id,
              tasks: localTasks,
              habits: localHabits,
              updated_at: new Date().toISOString(),
            });

          if (saveError) throw saveError;
        }

        const { data: budgetRow, error: budgetError } = await supabase
          .from("lifehq_budget")
          .select("budget_data")
          .eq("user_id", id)
          .maybeSingle();

        if (budgetError) throw budgetError;

        if (budgetRow?.budget_data && !cancelled) {
  setBudget((current) => ({ ...current, ...budgetRow.budget_data }));

  if (Array.isArray(budgetRow.budget_data.bills)) {
    setBills(budgetRow.budget_data.bills);
  }
}

        if (!cancelled) {
          setSyncStatus("Synced 🎀");
          setLoaded(true);
        }
      } catch (error) {
        console.error("LIFE HQ loading error:", error);

        if (!cancelled) {
        const message =
  error instanceof Error
    ? error.message
    : JSON.stringify(error) ?? String(error);
          setSyncStatus("Sync issue: " + message);
          setLoaded(true);
        }
      }
      
        
      
    

    loadData();

    return () => {
      cancelled = true;
    };
  }, [router]);

  useEffect(() => {
    if (!loaded || !userId) return;

    const timeout = setTimeout(async () => {
      setSyncStatus("Saving...");

      const supabase = createClient();

      const { error } = await supabase
        .from("lifehq_data")
        .upsert({
          user_id: userId,
          tasks,
          habits,
          updated_at: new Date().toISOString(),
        });

      if (error) {
        console.error("LIFE HQ saving error:", error);
        setSyncStatus("Not synced — please refresh");
      } else {
        setSyncStatus("All changes saved 🎀");
        localStorage.setItem("lifehq-tasks", JSON.stringify(tasks));
        localStorage.setItem("lifehq-habits", JSON.stringify(habits));
      }
    }, 700);

    return () => clearTimeout(timeout);
  }, [tasks, habits, loaded, userId]);
useEffect(() => {
  if (!loaded || !userId) return;

  const timeout = setTimeout(async () => {
    const supabase = createClient();

    const { error } = await supabase.from("lifehq_budget").upsert({
      user_id: userId,
     budget_data: { ...budget, bills },
      updated_at: new Date().toISOString(),
    });

    if (error) {
      console.error("Budget saving error:", error);
      setSyncStatus("Budget not synced");
    } else {
      setSyncStatus("All changes saved 🎀");
    }
  }, 700);

  return () => clearTimeout(timeout);
}, [budget, bills, loaded, userId]);

  function addTask(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((current) => [...current, newTask.trim()]);
    setNewTask("");
  }

  async function signOut() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace("/");
    router.refresh();
  }
const [bills, setBills] = useState([
  { name: "Car Note", amount: 576, paid: false },
  { name: "Car Insurance", amount: 243, paid: false },
  { name: "Phone", amount: 133, paid: false },
  { name: "Storage", amount: 75, paid: false },
  { name: "Daycare", amount: 313, paid: false },
  { name: "Credit Card", amount: 25, paid: false },
  { name: "Student Loans", amount: 240, paid: false },
  { name: "Subscriptions", amount: 50, paid: false },
  { name: "Gas", amount: 30, paid: false },
]);
  const completed = habits.filter(Boolean).length;

  return (
    <main className="min-h-screen bg-[#fff3f6] text-[#805c6c]">
      <header className="border-b border-[#f1dce4] bg-white/90 px-5 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.3em] text-[#bd8197]">
              THE YEAR OF BECOMING
            </p>
            <h1 className="font-serif text-3xl text-[#9d627b]">
              LIFE HQ 🎀
            </h1>
          </div>
          <button
            onClick={signOut}
            className="rounded-full border border-[#efd5df] px-4 py-2 text-sm"
          >
            Sign Out
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <p className="mb-4 text-right text-xs text-[#bd8197]">
          {syncStatus}
        </p>

        <section className="rounded-3xl bg-gradient-to-r from-[#f8dce6] to-[#fffafd] p-8 shadow-sm">
          <p className="text-sm tracking-widest text-[#b77994]">
            YOUR NEXT CHAPTER STARTS HERE
          </p>
          <h2 className="mt-3 font-serif text-4xl text-[#9d627b]">
            Welcome to your soft life. ♡
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6">
            Pretty plans. Big dreams. Soft life. Strong goals.
            One day at a time, one goal at a time.
          </p>
          <div className="mt-5 text-2xl">🎀 ✨ 🕊️</div>
        </section>

        <section className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            ["🏡", "House Fund", "My future home starts here."],
            ["💕", "Personal Growth", "Becoming my best self."],
            ["✈️", "Travel Dreams", "Making memories along the way."],
          ].map(([emoji, title, description]) => (
            <div key={title} className="rounded-2xl border border-[#f1dce4] bg-white p-5 shadow-sm">
              <p className="text-3xl">{emoji}</p>
              <h3 className="mt-3 font-serif text-xl text-[#9d627b]">{title}</h3>
              <p className="mt-1 text-sm">{description}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#f1dce4] bg-white p-6 shadow-sm">
            <h3 className="font-serif text-2xl text-[#9d627b]">
              Today's To-Do List ♡
            </h3>
            <form onSubmit={addTask} className="mt-5 flex gap-2">
              <input
                value={newTask}
                onChange={(e) => setNewTask(e.target.value)}
                placeholder="Add something to your day..."
                className="min-w-0 flex-1 rounded-xl border border-[#efd5df] bg-[#fffafb] p-3 text-sm outline-none"
              />
              <button className="rounded-xl bg-[#d99bb2] px-4 text-white">
                Add
              </button>
            </form>
            <div className="mt-4 space-y-3">
              {tasks.length === 0 && (
                <p className="text-sm text-[#b49aa5]">
                  Your list is waiting for your first task. 🎀
                </p>
              )}
              {tasks.map((task, index) => (
                <div key={`${task}-${index}`} className="flex items-center justify-between rounded-xl bg-[#fff5f8] p-3 text-sm">
                  <span>{task}</span>
                  <button
                    onClick={() => setTasks(tasks.filter((_, i) => i !== index))}
                    className="text-[#bd8197]"
                    aria-label="Delete task"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#f1dce4] bg-white p-6 shadow-sm">
            <h3 className="font-serif text-2xl text-[#9d627b]">
              My Daily Habits ✨
            </h3>
            <p className="mt-2 text-sm">
              {completed} of {initialHabits.length} habits completed
            </p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#f8e7ed]">
              <div
                className="h-full rounded-full bg-[#d99bb2] transition-all"
                style={{ width: `${completed / initialHabits.length * 100}%` }}
              />
            </div>
            <div className="mt-5 space-y-4">
              {initialHabits.map((habit, index) => (
                <label key={habit} className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={habits[index]}
                    onChange={() =>
                      setHabits(habits.map((value, i) =>
                        i === index ? !value : value
                      ))
                    }
                    className="h-5 w-5 accent-[#d99bb2]"
                  />
                  <span className={habits[index] ? "line-through opacity-50" : ""}>
                    {habit}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8">
          <h3 className="mb-4 font-serif text-2xl text-[#9d627b]"><section className="mt-8 rounded-3xl border border-[#f1dce4] bg-white p-6 shadow-sm">
  <p className="text-xs tracking-widest text-[#bd8197]">
    MONEY MANAGEMENT 🎀
  </p>
  <h3 className="mt-2 font-serif text-2xl text-[#9d627b]">
    Budget & Savings HQ
  </h3>
  <p className="mt-2 text-sm">
    Building financial peace, one paycheck at a time.
  </p>

  <div className="mt-5 grid gap-4 sm:grid-cols-2">
    {([
      ["paycheck", "Biweekly Paycheck"],
      ["emergencyFund", "Emergency Fund Saved"],
      ["emergencyGoal", "Emergency Fund Goal"],
      ["houseSavings", "House Savings"],
      ["checkingCushion", "Checking Cushion"],
    ] as const).map(([key, label]) => (
      <label key={key} className="block text-sm">
        <span className="mb-2 block text-[#9d627b]">{label}</span>
        <div className="flex items-center rounded-xl border border-[#efd5df] bg-[#fffafb] px-3">
          <span className="text-[#bd8197]">$</span>
          <input
            type="number"
            min="0"
            value={budget[key]}
            onChange={(e) =>
              setBudget((current) => ({
                ...current,
                [key]: e.target.value,
              }))
            }
            className="w-full bg-transparent p-3 outline-none"
          />
        </div>
      </label>
    ))}
  </div>

  <div className="mt-5 rounded-2xl bg-[#fff3f6] p-4">
    <p className="text-sm text-[#9d627b]">
      Emergency Fund Progress
    </p>
    <p className="mt-2 font-serif text-xl">
      ${Number(budget.emergencyFund).toLocaleString()} of $
      {Number(budget.emergencyGoal).toLocaleString()}
    </p>
    <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#f3dce5]">
      <div
        className="h-full rounded-full bg-[#d99bb2]"
        style={{
          width: `${Math.min(
            100,
            Number(budget.emergencyGoal) > 0
              ? (Number(budget.emergencyFund) /
                  Number(budget.emergencyGoal)) * 100
              : 0
          )}%`,
        }}
      />
    </div>
  </div>
</section>
            My Life, My Goals ♡
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {[
              ["📚", "Teaching HQ"],
              ["💻", "Tutoring Business"],
              ["👩‍👦", "Mommy Life"],
              ["💍", "Wedding Plans"],
              ["🧴", "Beauty & Self-Care"],
              ["📝", "Journal & Reflection"],
            ].map(([emoji, title]) => (
              <div key={title} className="rounded-2xl border border-[#f1dce4] bg-white p-5 text-center shadow-sm">
                <p className="text-3xl">{emoji}</p>
                <p className="mt-2 text-sm font-medium text-[#9d627b]">
                  {title}
                </p>
                <p className="mt-1 text-xs text-[#b49aa5]">Coming soon</p>
              </div>
            ))}
          </div>
        </section>
<section className="mt-8 rounded-3xl border border-[#f1dce4] bg-white p-6 shadow-sm">
  <h2 className="font-serif text-2xl text-[#9d627b]">
    My Bill Payment Tracker 🎀
  </h2>

  <p className="mt-2 text-sm">
    {bills.filter((bill) => bill.paid).length} of {bills.length} bills paid
  </p>

  <div className="mt-5 space-y-3">
    {bills.map((bill, index) => (
      <label
        key={bill.name}
        className="flex items-center justify-between rounded-xl bg-[#fff5f8] p-4"
      >
        <span className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={bill.paid}
            onChange={() =>
              setBills((current) =>
                current.map((item, i) =>
                  i === index ? { ...item, paid: !item.paid } : item
                )
              )
            }
            className="h-5 w-5 accent-[#d99bb2]"
          />
          <span className={bill.paid ? "line-through opacity-50" : ""}>
            {bill.name}
          </span>
        </span>

        <span>${bill.amount.toFixed(2)}</span>
      </label>
    ))}
  </div>
</section>
        
      </main>
  );
}

