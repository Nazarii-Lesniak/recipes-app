import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getAuthorProfileWithRecipes } from "@/entities/recipe/server/recipe-service";
import { AuthorView } from "@/views/author/ui/author-view";

export const revalidate = 60;

type AuthorPageParams = { params: Promise<{ locale: string; username: string }> };

function decodeUsername(raw: string): string {
  try {
    return decodeURIComponent(raw);
  } catch {
    return raw;
  }
}

export async function generateMetadata({ params }: AuthorPageParams) {
  const { locale, username: rawUsername } = await params;
  const username = decodeUsername(rawUsername);
  const [profile, t] = await Promise.all([
    getAuthorProfileWithRecipes(username),
    getTranslations({ locale, namespace: "author" }),
  ]);
  if (!profile) {
    return {};
  }

  const title = `@${profile.author.username}`;
  const description = `${t("title")} @${profile.author.username} · ${t("recipesCount", {
    count: profile.total,
  })}`;
  return {
    title,
    description,
    openGraph: { title, description },
  };
}

export default async function AuthorPage({ params }: AuthorPageParams) {
  const { locale, username: rawUsername } = await params;
  setRequestLocale(locale);

  const profile = await getAuthorProfileWithRecipes(decodeUsername(rawUsername));
  if (!profile) {
    notFound();
  }

  return <AuthorView author={profile.author} recipes={profile.recipes} total={profile.total} />;
}
