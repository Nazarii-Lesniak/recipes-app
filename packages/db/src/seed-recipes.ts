import { SEED_CATEGORIES } from "@recipes/domain";
import { config } from "dotenv";
import { eq } from "drizzle-orm";
import { closeDb, getDb } from "./client";
import { SEED_RECIPES } from "./data/seed-recipes-data";
import {
  categories,
  recipeCategories,
  recipeIngredients,
  recipeSteps,
  recipes,
  recipeTags,
  tags,
  users,
} from "./schema";

config({ path: "../../.env" });
config({ path: "../../.env.local" });

const SEED_AUTHOR = {
  id: "seed-chef-smakolyk",
  name: "Шеф Смаколик",
  username: "smakolyk_chef",
  displayUsername: "smakolyk_chef",
  displayName: "Шеф Смаколик",
  email: "chef@smakolyk.local",
  emailVerified: true,
  role: "user" as const,
};

async function main() {
  const db = getDb();

  const categoryIdBySlug = new Map<string, string>();
  for (const category of SEED_CATEGORIES) {
    const [row] = await db
      .insert(categories)
      .values(category)
      .onConflictDoUpdate({
        target: categories.slug,
        set: {
          nameUk: category.nameUk,
          nameEn: category.nameEn,
          icon: category.icon,
          sortOrder: category.sortOrder,
        },
      })
      .returning({ id: categories.id, slug: categories.slug });

    if (row) {
      categoryIdBySlug.set(row.slug, row.id);
    }
  }

  await db.insert(users).values(SEED_AUTHOR).onConflictDoNothing({ target: users.id });
  const [author] = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.id, SEED_AUTHOR.id))
    .limit(1);

  if (!author) {
    throw new Error("Failed to resolve seed author user.");
  }

  const existingRows = await db.select({ slug: recipes.slug }).from(recipes);
  const existingSlugs = new Set(existingRows.map((row) => row.slug));

  let insertedCount = 0;
  let skippedCount = 0;

  for (const item of SEED_RECIPES) {
    if (existingSlugs.has(item.slug)) {
      skippedCount += 1;
      continue;
    }

    await db.transaction(async (tx) => {
      const [created] = await tx
        .insert(recipes)
        .values({
          authorId: author.id,
          slug: item.slug,
          title: item.title,
          description: item.description,
          baseServings: item.baseServings,
          prepTimeMin: item.prepTimeMin,
          cookTimeMin: item.cookTimeMin,
          difficulty: item.difficulty,
          visibility: "public",
          status: "active",
          moderationStatus: "approved",
          locale: item.locale,
        })
        .returning({ id: recipes.id });

      if (!created) {
        return;
      }

      if (item.ingredients.length > 0) {
        await tx.insert(recipeIngredients).values(
          item.ingredients.map((ing, index) => ({
            recipeId: created.id,
            sortOrder: index + 1,
            groupName: ing.groupName ?? null,
            name: ing.name,
            amount: ing.amount !== null ? String(ing.amount) : null,
            unit: ing.unit,
            note: ing.note ?? null,
            isScalable: ing.isScalable ?? (ing.unit !== "to_taste" && ing.unit !== "pinch"),
          })),
        );
      }

      if (item.steps.length > 0) {
        await tx.insert(recipeSteps).values(
          item.steps.map((step, index) => ({
            recipeId: created.id,
            stepNumber: index + 1,
            instruction: step.instruction,
            timerSeconds: step.timerSeconds ?? null,
          })),
        );
      }

      const catLinks = item.categorySlugs
        .map((slug) => categoryIdBySlug.get(slug))
        .filter((id): id is string => Boolean(id));

      if (catLinks.length > 0) {
        await tx
          .insert(recipeCategories)
          .values(
            catLinks.map((categoryId) => ({
              recipeId: created.id,
              categoryId,
            })),
          )
          .onConflictDoNothing();
      }

      for (const tag of item.tags) {
        await tx
          .insert(tags)
          .values({ slug: tag.slug, name: tag.name })
          .onConflictDoNothing({ target: tags.slug });

        const [tagRow] = await tx
          .select({ id: tags.id })
          .from(tags)
          .where(eq(tags.slug, tag.slug))
          .limit(1);

        if (tagRow) {
          await tx
            .insert(recipeTags)
            .values({ recipeId: created.id, tagId: tagRow.id })
            .onConflictDoNothing();
        }
      }
    });

    insertedCount += 1;
  }

  console.log(
    `Recipe seed complete: ${insertedCount} inserted, ${skippedCount} already existed (total in seed: ${SEED_RECIPES.length}).`,
  );
  await closeDb();
}

main().catch(async (error) => {
  console.error("Failed to seed recipes:", error);
  await closeDb();
  process.exit(1);
});
