"use client";

import { ArrowRight, Plus, Search, Sparkles, UtensilsCrossed } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/core/i18n/navigation";
import type { RecipeCardDto } from "@/entities/recipe/server/recipe-service";
import { RecipeCard } from "@/entities/recipe/ui/recipe-card";
import { Button, Card } from "@/shared/ui";

export function HomeView({
  latestRecipes,
  popularRecipes,
}: {
  latestRecipes: RecipeCardDto[];
  popularRecipes: RecipeCardDto[];
}) {
  const t = useTranslations("home");
  const hasRecipes = latestRecipes.length > 0 || popularRecipes.length > 0;

  return (
    <main className="mx-auto w-full max-w-6xl space-y-14 px-4 py-8 md:py-12">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card via-card to-secondary/60 p-6 md:p-12">
        <div className="max-w-2xl space-y-5">
          <h1 className="font-editorial text-3xl font-bold tracking-tight text-foreground sm:text-4xl md:text-5xl">
            {t("heroTitle")}
          </h1>

          <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
            {t("heroSubtitle")}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="lg" asChild>
              <Link href="/search">
                <Search className="h-4 w-4" />
                <span>{t("heroFindCta")}</span>
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/recipes/new">
                <Plus className="h-4 w-4" />
                <span>{t("heroCreateCta")}</span>
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/recipes/new?tab=ai">
                <Sparkles className="h-4 w-4 text-primary" />
                <span>{t("heroImportCta")}</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {!hasRecipes ? (
        <Card className="flex flex-col items-center justify-center gap-4 border-dashed p-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">
            <UtensilsCrossed className="h-7 w-7" />
          </div>
          <div className="max-w-md space-y-1.5">
            <h2 className="font-editorial text-xl font-semibold">{t("emptyCatalogTitle")}</h2>
            <p className="text-sm text-muted-foreground">{t("emptyCatalogDescription")}</p>
          </div>
          <Button asChild>
            <Link href="/recipes/new">
              <Plus className="h-4 w-4" />
              <span>{t("emptyCatalogCta")}</span>
            </Link>
          </Button>
        </Card>
      ) : (
        <>
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-editorial text-2xl font-bold">{t("latestTitle")}</h2>
              <Button variant="ghost" className="text-base" asChild>
                <Link href="/search?sort=latest">
                  <span>{t("viewAll")}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {latestRecipes.map((recipe) => (
                <RecipeCard key={recipe.id} recipe={recipe} />
              ))}
            </div>
          </section>

          {popularRecipes.length > 0 ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-editorial text-2xl font-bold">{t("popularTitle")}</h2>
                <Button variant="ghost" className="text-base" asChild>
                  <Link href="/search?sort=popular">
                    <span>{t("viewAll")}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {popularRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            </section>
          ) : null}
        </>
      )}
    </main>
  );
}
