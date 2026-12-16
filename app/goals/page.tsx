import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

async function requireUserId() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user.id;
}

const text = (form: FormData, key: string) =>
  String(form.get(key) ?? "").trim();

async function createGoal(form: FormData) {
  "use server";
  const userId = await requireUserId();
  const name = text(form, "name");
  const timeline = text(form, "timeline");
  if (!name || !timeline) return;

  await prisma.goal.create({
    data: { name, timeline, description: text(form, "description"), userId },
  });
  revalidatePath("/goals");
}

async function createSubGoal(goalId: string, form: FormData) {
  "use server";
  const userId = await requireUserId();
  const name = text(form, "name");
  const goal = await prisma.goal.findFirst({ where: { id: goalId, userId } });
  if (!name || !goal) return;

  await prisma.subGoal.create({ data: { name, goalId } });
  revalidatePath("/goals");
}

async function toggleGoal(id: string, isDone: boolean) {
  "use server";
  const userId = await requireUserId();
  await prisma.goal.updateMany({ where: { id, userId }, data: { isDone } });
  revalidatePath("/goals");
}

async function toggleSubGoal(id: string, isDone: boolean) {
  "use server";
  const userId = await requireUserId();
  await prisma.subGoal.updateMany({
    where: { id, goal: { userId } },
    data: { isDone },
  });
  revalidatePath("/goals");
}

const field =
  "w-full rounded-xl border border-[#E8E3D6] bg-white px-3 py-2 text-sm text-[#1F1E1B] outline-none focus:ring-2 focus:ring-[#56705A]";
const button =
  "shrink-0 rounded-xl bg-[#56705A] px-4 py-2 text-sm font-medium text-white hover:opacity-90";

function Check({
  done,
  label,
  action,
}: {
  done: boolean;
  label: string;
  action: () => Promise<void>;
}) {
  return (
    <form action={action}>
      <button
        type="submit"
        aria-label={`${done ? "Mark not done" : "Mark done"}: ${label}`}
        className={`flex size-5 items-center justify-center rounded-full border-2 border-[#56705A] text-xs ${
          done ? "bg-[#56705A] text-white" : "bg-white"
        }`}
      >
        {done && "✓"}
      </button>
    </form>
  );
}

export default async function GoalsPage() {
  const userId = await requireUserId();
  const goals = await prisma.goal.findMany({
    where: { userId },
    include: { subgoals: { orderBy: { name: "asc" } } },
    orderBy: { name: "asc" },
  });

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">My goals</h1>

      <form
        action={createGoal}
        className="space-y-3 rounded-2xl border border-[#E8E3D6] bg-[#FFFDF8] p-4"
      >
        <input
          name="name"
          required
          placeholder="Goal, e.g. SAT 1500+"
          className={field}
        />
        <input
          name="timeline"
          required
          placeholder="Timeline, e.g. May 2027"
          className={field}
        />
        <textarea
          name="description"
          rows={2}
          placeholder="Description (optional)"
          className={field}
        />
        <button type="submit" className={button}>
          Add goal
        </button>
      </form>

      {goals.length === 0 && (
        <p className="text-center text-sm text-[#6B675F]">
          No goals yet. Add your first one above.
        </p>
      )}

      {goals.map((goal) => (
        <section
          key={goal.id}
          className={`rounded-2xl border border-[#E8E3D6] p-4 text-[#1F1E1B] shadow-sm ${
            goal.isDone ? "bg-[#E6ECE3]" : "bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <Check
              done={goal.isDone}
              label={goal.name}
              action={toggleGoal.bind(null, goal.id, !goal.isDone)}
            />
            <div className="min-w-0 flex-1">
              <h2
                className={`font-semibold ${goal.isDone ? "line-through opacity-60" : ""}`}
              >
                {goal.name}
              </h2>
              <p className="text-xs text-[#6B675F]">
                {goal.timeline}
                {goal.subgoals.length > 0 &&
                  ` · ${goal.subgoals.filter((s) => s.isDone).length}/${goal.subgoals.length} steps done`}
              </p>
              {goal.description && (
                <p className="mt-1 text-sm text-[#6B675F]">
                  {goal.description}
                </p>
              )}
            </div>
          </div>

          <div className="ml-2.5 mt-3 space-y-2 border-l-2 border-[#E8E3D6] pl-5">
            {goal.subgoals.map((sub) => (
              <div key={sub.id} className="flex items-center gap-3">
                <Check
                  done={sub.isDone}
                  label={sub.name}
                  action={toggleSubGoal.bind(null, sub.id, !sub.isDone)}
                />
                <span
                  className={`text-sm ${sub.isDone ? "line-through opacity-60" : ""}`}
                >
                  {sub.name}
                </span>
              </div>
            ))}

            <form
              action={createSubGoal.bind(null, goal.id)}
              className="flex gap-2"
            >
              <input
                name="name"
                required
                placeholder="Add a step"
                className={field}
              />
              <button type="submit" className={button}>
                Add
              </button>
            </form>
          </div>
        </section>
      ))}
    </div>
  );
}
