import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const { error, message } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Log in</h1>

      {message && (
        <p className="rounded-lg bg-[#E6ECE3] p-3 text-sm">{message}</p>
      )}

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

        {error && (
          <p role="alert" className="text-sm text-[#E5484D]">
            Wrong email or password
          </p>
        )}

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
}
