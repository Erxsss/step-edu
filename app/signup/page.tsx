import { Suspense } from "react";
import Link from "next/link";
import { signUp } from "@/app/auth/actions";

async function ErrorMessage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  if (!error) return null;
  return (
    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{error}</p>
  );
}

export default function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Create account</h1>
      <Suspense>
        <ErrorMessage searchParams={searchParams} />
      </Suspense>
      <form action={signUp} className="flex flex-col gap-3">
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
          placeholder="Password (8+ characters)"
          required
          minLength={8}
          className="rounded-lg border p-3"
        />
        <button className="rounded-lg bg-[#5B5BD6] p-3 font-medium text-white">
          Sign up
        </button>
      </form>
      <p className="text-sm">
        Have an account?{" "}
        <Link href="/login" className="text-[#5B5BD6]">
          Log in
        </Link>
      </p>
    </main>
  );
}
