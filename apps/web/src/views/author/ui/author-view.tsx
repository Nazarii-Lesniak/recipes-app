"use client";

import { ChefHat, Search, UtensilsCrossed } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/core/i18n/navigation";
import type { AuthorProfileDto, RecipeCardDto } from "@/entities/recipe/server/recipe-service";
import { RecipeCard } from "@/entities/recipe/ui/recipe-card";
import { Button, Card } from "@/shared/ui";

export function AuthorView({
  author,
  recipes,
  total,
}: {
  author: AuthorProfileDto;
  recipes: RecipeCardDto[];
  total: number;
}) {
  const t = useTranslations("author");

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 md:py-12">
      <section className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
          <ChefHat className="h-8 w-8" />
        </div>
        <div className="min-w-0 space-y-1">
          <p className="text-sm text-muted-foreground">{t("title")}</p>
          <h1 className="font-editorial truncate text-3xl font-bold tracking-tight sm:text-4xl">
            @{author.username}
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
            {author.displayName ? (
              <>
                <span className="font-medium text-foreground">{author.displayName}</span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span className="tabular-nums">{t("recipesCount", { count: total })}</span>
          </div>
        </div>
      </section>

      {recipes.length === 0 ? (
        <Card className="flex flex-col items-center justify-center gap-4 border-dashed p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
            <UtensilsCrossed className="h-7 w-7" />
          </div>
          <div className="max-w-md space-y-1.5">
            <h2 className="font-editorial text-xl font-semibold">{t("emptyTitle")}</h2>
            <p className="text-sm text-muted-foreground">{t("emptyDescription")}</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/search">
              <Search className="h-4 w-4" />
              <span>{t("browseCta")}</span>
            </Link>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </main>
  );
}
