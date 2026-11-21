import { requireUser } from "@/lib/auth";
import { signOut } from "@/app/auth/actions";

export default async function DashboardPage() {
  const user = await requireUser();

  return (
    <main className="p-6">
      <h1 className="text-2xl font-semibold">Hello, {user.email}</h1>
      <form action={signOut} className="mt-4">
        <button className="rounded-lg border px-4 py-2">Log out</button>
      </form>
    </main>
  );
}
