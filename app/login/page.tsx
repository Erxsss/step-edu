import { Suspense } from "react";
import Link from "next/link";
import { signIn } from "@/app/auth/actions";


export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Log in</h1>
      <form action={signIn} className="flex flex-col gap-3">
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          className="rounded-lg border p-3"
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          required
          className="rounded-lg border p-3"
        />
        <button className="rounded-lg bg-[#5B5BD6] p-3 font-medium text-white">
          Log in
        </button>
      </form>
      <p className="text-sm">
        No account?{" "}
        <Link href="/signup" className="text-[#5B5BD6]">
          Sign up
        </Link>
      </p>
    </main>
  );
  redirect(`/verify?email=${encodeURIComponent(email)}`);
}
