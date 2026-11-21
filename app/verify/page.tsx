import { verifyCode } from "@/app/auth/actions";

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; error?: string }>;
}) {
  const { email = "" } = await searchParams;

  return (
    <main className="mx-auto flex min-h-screen max-w-sm flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-semibold">Enter your code</h1>
      <p className="text-sm">We sent a code to {email}.</p>

      <form action={verifyCode} className="flex flex-col gap-3">
        <input type="hidden" name="email" value={email} />
        <input
          name="token"
          inputMode="numeric"
          maxLength={6}
          placeholder="123456"
          required
          className="rounded-lg border p-3 text-center text-xl tracking-widest"
        />
        <button className="rounded-lg bg-[#5B5BD6] p-3 font-medium text-white">
          Verify
        </button>
      </form>
    </main>
  );
}
