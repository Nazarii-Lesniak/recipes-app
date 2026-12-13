import { getTranslations, setRequestLocale } from "next-intl/server";
import { listCachedPublicRecipes } from "@/entities/recipe/server/recipe-service";
import { HomeView } from "@/views/home/ui/home-view";

export const revalidate = 60;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [tCommon, tHome] = await Promise.all([
    getTranslations({ locale, namespace: "common" }),
    getTranslations({ locale, namespace: "home" }),
  ]);
  return {
    title: tCommon("appName"),
    description: tHome("heroSubtitle"),
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [latest, popular] = await Promise.all([
    listCachedPublicRecipes({
      difficulty: "all",
      sort: "latest",
      page: 1,
      limit: 6,
    }),
    listCachedPublicRecipes({
      difficulty: "all",
      sort: "popular",
      page: 1,
      limit: 6,
    }),
  ]);

  return <HomeView latestRecipes={latest.items} popularRecipes={popular.items} />;
}
