import { cache } from "react";
import * as d from "@/data/portfolio";
import { getDb } from "@/lib/mongo";

/**
 * Everything the admin panel can edit. src/data/portfolio.ts holds the defaults; any section saved
 * in MongoDB (collection "content", document "site") replaces its default. Without MONGODB_URI, or if
 * the database is unreachable, the site simply renders the defaults.
 */
export const defaults = {
  person: d.person,
  socials: d.socials,
  about: d.about,
  projects: d.projects,
  skills: d.skills,
  experience: d.experience,
  education: d.education,
  currentlyBuilding: d.currentlyBuilding,
  philosophy: d.philosophy,
  contact: d.contact,
};

export type Content = typeof defaults;
export type SectionKey = keyof Content;
export const SECTION_KEYS = Object.keys(defaults) as SectionKey[];

type Doc = { _id: string } & Partial<Content>;

export async function readSaved(): Promise<Partial<Content>> {
  const db = await getDb();
  if (!db) return {};
  const doc = await db.collection<Doc>("content").findOne({ _id: "site" });
  if (!doc) return {};
  const { _id, ...rest } = doc;
  void _id;
  return rest;
}

export const getContent = cache(async (): Promise<Content> => {
  try {
    const saved = await readSaved();
    const out = { ...defaults };
    for (const k of SECTION_KEYS) if (saved[k] !== undefined && saved[k] !== null) (out as Record<string, unknown>)[k] = saved[k];
    return out;
  } catch (e) {
    console.error("[content] falling back to defaults:", e);
    return defaults;
  }
});
