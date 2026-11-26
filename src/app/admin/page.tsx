import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { defaults, getContent, readSaved } from "@/lib/content";
import { Editor } from "./Editor";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  const content = await getContent();
  let saved: string[] = [];
  let dbError: string | null = null;
  if (!process.env.MONGODB_URI) dbError = "MONGODB_URI is not set. You can browse, but saving is disabled.";
  else {
    try {
      saved = Object.keys(await readSaved()).filter((k) => k in defaults);
    } catch (e) {
      dbError = `Cannot reach MongoDB: ${(e as Error).message}`;
    }
  }
  return <Editor content={content} defaults={defaults} saved={saved} dbError={dbError} />;
}
