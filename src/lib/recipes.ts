import { getCollection, type CollectionEntry } from "astro:content";
import { fmtTime } from "./format";
import { COLLECTIONS } from "../collections";
export { fmtTime, isoDuration, fmtQty, unitLabel, ingredientLine } from "./format";

export type Recipe = CollectionEntry<"recipes">;

export const TAG_ORDER = [
  "Breakfast", "Lunch", "Dinner", "Soup", "Side", "Dessert", "Snack", "Drink",
  "Quick", "Vegetarian", "Vegan", "Gluten-free", "Kid-friendly", "Make-ahead", "Baking",
];

/** Tags including the computed "Quick" tag (30 minutes or less). */
export function tagsOf(r: Recipe): string[] {
  const t = [...r.data.tags] as string[];
  if (r.data.time <= 30) t.push("Quick");
  return t.sort((a, b) => TAG_ORDER.indexOf(a) - TAG_ORDER.indexOf(b));
}

export const tagSlug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");

let cache: Recipe[] | undefined;
/** All published recipes, sorted alphabetically. Cached per build. */
export async function allRecipes(): Promise<Recipe[]> {
  if (!cache) {
    cache = (await getCollection("recipes", (r) => !r.data.draft))
      .sort((a, b) => a.data.title.localeCompare(b.data.title));
  }
  return cache;
}

export async function allTags(): Promise<{ tag: string; slug: string; count: number }[]> {
  const counts = new Map<string, number>();
  for (const r of await allRecipes()) for (const t of tagsOf(r)) counts.set(t, (counts.get(t) ?? 0) + 1);
  return [...counts.entries()]
    .sort((a, b) => TAG_ORDER.indexOf(a[0]) - TAG_ORDER.indexOf(b[0]))
    .map(([tag, count]) => ({ tag, slug: tagSlug(tag), count }));
}

export function describe(r: Recipe): string {
  if (r.data.description) return r.data.description;
  const t = tagsOf(r).map((x) => x.toLowerCase()).join(", ");
  return `${r.data.title}: ${r.data.ingredients.length} ingredients, ${fmtTime(r.data.time)}, serves ${r.data.servings}. ${t}. No ads, no life story — just the recipe.`.slice(0, 160);
}

/** Collections that list this recipe. */
export const collectionsOf = (r: Recipe) =>
  COLLECTIONS.filter((c) => c.sections.some((s) => s.recipes.includes(r.id)));

const COURSES = ["Breakfast", "Lunch", "Dinner", "Soup", "Side", "Dessert", "Snack", "Drink"];
/**
 * Recipes to link from the bottom of `r`: same collection section and course first, then other shared tags.
 * Ties go to the next recipes alphabetically (wrapping around), so links spread over the whole site
 * instead of piling up on the first few titles.
 */
export async function relatedRecipes(r: Recipe, count = 6): Promise<Recipe[]> {
  const all = await allRecipes();
  const at = all.findIndex((x) => x.id === r.id);
  const tags = tagsOf(r);
  // Sections of a collection are hand-picked to go together ("The lucky dinner"), so they count most.
  const sections = COLLECTIONS.flatMap((c) => c.sections).filter((s) => s.recipes.includes(r.id));
  return all
    .map((x, i) => ({
      x,
      gap: (i - at + all.length) % all.length,
      score: tagsOf(x).filter((t) => tags.includes(t)).reduce((n, t) => n + (COURSES.includes(t) ? 3 : 1), 0)
        + (sections.some((s) => s.recipes.includes(x.id)) ? 5 : 0),
    }))
    .filter(({ gap }) => gap > 0)
    .sort((a, b) => b.score - a.score || a.gap - b.gap)
    .slice(0, count)
    .map(({ x }) => x);
}

/** Prefix a site path with the configured base. */
export function url(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}${path.startsWith("/") ? path : "/" + path}`;
}
