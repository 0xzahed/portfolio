import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="grid min-h-svh place-items-center px-4">
      <div className="surface w-full max-w-[400px] rounded-[28px] border border-rule p-7 md:p-8">
        <p className="eyebrow-pill">Admin</p>
        <h1 className="mt-5 text-2xl font-semibold tracking-[-0.03em] text-bone">Sign in</h1>
        <p className="mt-1 text-sm text-ash">Edit everything on the portfolio.</p>
        <LoginForm />
      </div>
    </main>
  );
}
