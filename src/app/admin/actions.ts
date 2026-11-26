"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, createSession, destroySession, isAdmin } from "@/lib/auth";
import { SECTION_KEYS, type SectionKey } from "@/lib/content";
import { getDb } from "@/lib/mongo";

export type LoginState = { error?: string };

export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  if (!process.env.ADMIN_PASSWORD) return { error: "ADMIN_PASSWORD is not set on the server." };
  // Small fixed delay blunts password guessing.
  await new Promise((r) => setTimeout(r, 600));
  if (!checkPassword(String(form.get("password") ?? ""))) return { error: "Wrong password." };
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export type SaveResult = { ok: true } | { ok: false; error: string };

async function guard(section: string): Promise<SaveResult | null> {
  if (!(await isAdmin())) return { ok: false, error: "Session expired. Log in again." };
  if (!SECTION_KEYS.includes(section as SectionKey)) return { ok: false, error: "Unknown section." };
  return null;
}

export async function saveSection(section: SectionKey, value: unknown): Promise<SaveResult> {
  const bad = await guard(section);
  if (bad) return bad;
  if (value === null || typeof value !== "object") return { ok: false, error: "Invalid data." };
  if (JSON.stringify(value).length > 500_000) return { ok: false, error: "Too large." };
  const db = await getDb();
  if (!db) return { ok: false, error: "MONGODB_URI is not set, so changes cannot be saved." };
  try {
    await db.collection<{ _id: string }>("content").updateOne(
      { _id: "site" },
      { $set: { [section]: value, updatedAt: new Date() } },
      { upsert: true },
    );
  } catch (e) {
    return { ok: false, error: `Database error: ${(e as Error).message}` };
  }
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function resetSection(section: SectionKey): Promise<SaveResult> {
  const bad = await guard(section);
  if (bad) return bad;
  const db = await getDb();
  if (!db) return { ok: false, error: "MONGODB_URI is not set." };
  await db.collection<{ _id: string }>("content").updateOne({ _id: "site" }, { $unset: { [section]: "" } });
  revalidatePath("/", "layout");
  return { ok: true };
}
