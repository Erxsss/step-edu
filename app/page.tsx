import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/current-user";

export default async function DashboardPage() {
  console.log("DASHBOARD PAGE RUNNING");

  const user = await getCurrentUser();
  if (!user) redirect("/login");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold">Hi, {user.displayName}</h1>
      <p>{user.email}</p>
    </div>
  );
}
