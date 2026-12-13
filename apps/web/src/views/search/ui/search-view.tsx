"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { Check, ChevronDown, Loader2, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useCallback, useEffect, useId, useState } from "react";
import { usePathname, useRouter } from "@/core/i18n/navigation";
import type { CategoryDto, RecipeCardDto, TagDto } from "@/entities/recipe/server/recipe-service";
import { RecipeCard } from "@/entities/recipe/ui/recipe-card";
import { cn } from "@/shared/lib/cn";
import {
  Badge,
  Button,
  Card,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Skeleton,
} from "@/shared/ui";

interface SearchResponse {
  items: RecipeCardDto[];
  total: number;
  page: number;
  limit: number;
}

interface TagsResponse {
  items: TagDto[];
}

const SKELETON_IDS = ["s1", "s2", "s3", "s4", "s5", "s6"] as const;

export function SearchView({ categories }: { categories: CategoryDto[] }) {
  const t = useTranslations("search");
  const tCommon = useTranslations("common");
  const tDiff = useTranslations("difficulty");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const tagTriggerId = useId();

  const qParam = searchParams.get("q") ?? "";
  const categoryParam = searchParams.get("category") ?? "all";
  const tagParam = searchParams.get("tag") ?? "";
  const difficultyParam = searchParams.get("difficulty") ?? "all";
  const maxTimeParam = searchParams.get("maxTime") ?? "any";
  const sortParam = searchParams.get("sort") ?? "latest";

  const [inputValue, setInputValue] = useState(qParam);
  const [tagOpen, setTagOpen] = useState(false);
  const [tagSearch, setTagSearch] = useState("");
  const [debouncedTagSearch, setDebouncedTagSearch] = useState("");
  const [pickedTag, setPickedTag] = useState<TagDto | null>(null);

  useEffect(() => {
    setInputValue(qParam);
  }, [qParam]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedTagSearch(tagSearch.trim());
    }, 200);
    return () => window.clearTimeout(timer);
  }, [tagSearch]);

  const updateParam = useCallback(
    (key: string, value: string | null) => {
      const next = new URLSearchParams(searchParams.toString());
      if (!value || value === "all" || value === "any") {
        next.delete(key);
      } else {
        next.set(key, value);
      }
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const trimmed = inputValue.trim();
    if (trimmed === qParam) return;
    const timer = window.setTimeout(() => {
      updateParam("q", trimmed || null);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [inputValue, qParam, updateParam]);

  const resetAll = () => {
    setInputValue("");
    setTagSearch("");
    setDebouncedTagSearch("");
    setPickedTag(null);
    setTagOpen(false);
    router.replace(pathname, { scroll: false });
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    updateParam("q", inputValue.trim() || null);
  };

  const apiParams = new URLSearchParams();
  if (qParam) apiParams.set("q", qParam);
  if (categoryParam !== "all") apiParams.set("category", categoryParam);
  if (tagParam) apiParams.set("tag", tagParam);
  if (difficultyParam !== "all") apiParams.set("difficulty", difficultyParam);
  if (maxTimeParam !== "any") apiParams.set("maxTime", maxTimeParam);
  apiParams.set("sort", sortParam);

  const { data, isLoading, isFetching } = useQuery<SearchResponse>({
    queryKey: ["recipes-search", apiParams.toString()],
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const res = await fetch(`/api/v1/recipes?${apiParams.toString()}`);
      if (!res.ok) {
        return { items: [], total: 0, page: 1, limit: 12 };
      }
      return (await res.json()) as SearchResponse;
    },
  });

  const tagListQuery = useQuery<TagsResponse>({
    queryKey: ["tags-filter", debouncedTagSearch],
    enabled: tagOpen,
    placeholderData: keepPreviousData,
    queryFn: async () => {
      const qs = debouncedTagSearch ? `?q=${encodeURIComponent(debouncedTagSearch)}` : "";
      const res = await fetch(`/api/v1/tags${qs}`);
      if (!res.ok) {
        return { items: [] };
      }
      return (await res.json()) as TagsResponse;
    },
  });

  const selectedTagQuery = useQuery<TagDto | null>({
    queryKey: ["tag-by-slug", tagParam],
    enabled: Boolean(tagParam) && pickedTag?.slug !== tagParam,
    queryFn: async () => {
      const res = await fetch(`/api/v1/tags?slug=${encodeURIComponent(tagParam)}`);
      if (!res.ok) {
        return null;
      }
      const json = (await res.json()) as TagsResponse;
      return json.items[0] ?? null;
    },
  });

  const selectedTagName =
    pickedTag?.slug === tagParam ? pickedTag.name : (selectedTagQuery.data?.name ?? tagParam);

  const maxTimeLabels: Record<string, string> = {
    "30": t("upTo30"),
    "60": t("upTo60"),
    "120": t("upTo120"),
  };

  const sortLabels: Record<string, string> = {
    popular: t("sortPopular"),
  };

  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];

  if (categoryParam !== "all") {
    const activeCat = categories.find((c) => c.slug === categoryParam);
    const catLabel = activeCat
      ? locale === "uk"
        ? activeCat.nameUk
        : activeCat.nameEn
      : categoryParam;
    activeChips.push({
      key: "category",
      label: `${t("categoryLabel")}: ${catLabel}`,
      onRemove: () => updateParam("category", null),
    });
  }

  if (tagParam) {
    activeChips.push({
      key: "tag",
      label: `#${selectedTagName}`,
      onRemove: () => {
        setPickedTag(null);
        updateParam("tag", null);
      },
    });
  }

  if (difficultyParam !== "all") {
    const diffLabel =
      difficultyParam === "easy" || difficultyParam === "medium" || difficultyParam === "hard"
        ? tDiff(difficultyParam)
        : difficultyParam;
    activeChips.push({
      key: "difficulty",
      label: `${t("difficultyLabel")}: ${diffLabel}`,
      onRemove: () => updateParam("difficulty", null),
    });
  }

  if (maxTimeParam !== "any") {
    activeChips.push({
      key: "maxTime",
      label: `${t("maxTimeLabel")}: ${maxTimeLabels[maxTimeParam] ?? `${maxTimeParam} ${tCommon("minutes")}`}`,
      onRemove: () => updateParam("maxTime", null),
    });
  }

  if (sortParam !== "latest") {
    activeChips.push({
      key: "sort",
      label: `${t("sortLabel")}: ${sortLabels[sortParam] ?? sortParam}`,
      onRemove: () => updateParam("sort", null),
    });
  }

  const tagItems = tagListQuery.data?.items ?? [];
  const resultsSignature = (data?.items ?? []).map((r) => r.id).join(",");

  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8">
      <div className="space-y-2">
        <h1 className="font-editorial text-3xl font-bold">{t("title")}</h1>
        <p className="text-sm text-muted-foreground">{t("subtitle")}</p>
      </div>

      <Card className="space-y-5 p-5">
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={tCommon("searchPlaceholder")}
              enterKeyHint="search"
              className="pl-10"
            />
          </div>
          <Button type="submit">{t("title")}</Button>
          <Button type="button" variant="outline" onClick={resetAll} className="gap-1.5">
            <RotateCcw className="h-4 w-4" />
            <span>{t("resetFilters")}</span>
          </Button>
        </form>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <div className="space-y-1.5">
            <Label>{t("categoryLabel")}</Label>
            <Select value={categoryParam} onValueChange={(v) => updateParam("category", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allCategories")}</SelectItem>
                {categories.map((cat) => (
                  <SelectItem key={cat.slug} value={cat.slug}>
                    {locale === "uk" ? cat.nameUk : cat.nameEn}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor={tagTriggerId}>{t("tagLabel")}</Label>
            <Popover
              open={tagOpen}
              onOpenChange={(open) => {
                setTagOpen(open);
                if (!open) {
                  setTagSearch("");
                }
              }}
            >
              <PopoverTrigger asChild>
                <button
                  id={tagTriggerId}
                  type="button"
                  role="combobox"
                  aria-expanded={tagOpen}
                  className="group flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground transition-colors duration-150 hover:border-primary/50 hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className={cn("truncate", !tagParam && "text-muted-foreground")}>
                    {tagParam ? `#${selectedTagName}` : t("tagPlaceholder")}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                      tagOpen && "rotate-180",
                    )}
                  />
                </button>
              </PopoverTrigger>
              <PopoverContent
                align="start"
                sideOffset={4}
                className="dropdown-animated w-[var(--radix-popover-trigger-width)] min-w-56 p-2"
              >
                <div className="relative">
                  <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={tagSearch}
                    onChange={(e) => setTagSearch(e.target.value)}
                    placeholder={t("tagSearchPlaceholder")}
                    className="h-8 pl-8 text-sm"
                    autoFocus
                  />
                </div>
                <div className="mt-1.5 max-h-52 space-y-0.5 overflow-y-auto" role="listbox">
                  {!debouncedTagSearch ? (
                    <button
                      type="button"
                      role="option"
                      aria-selected={!tagParam}
                      onClick={() => {
                        setPickedTag(null);
                        updateParam("tag", null);
                        setTagOpen(false);
                        setTagSearch("");
                      }}
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-muted",
                        !tagParam && "font-medium",
                      )}
                    >
                      <span className="truncate text-muted-foreground">{t("anyTag")}</span>
                      {!tagParam ? <Check className="h-4 w-4 shrink-0 text-primary" /> : null}
                    </button>
                  ) : null}

                  {tagListQuery.isLoading && !tagListQuery.data ? (
                    <div className="flex items-center justify-center py-4 text-xs text-muted-foreground">
                      <Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />
                      <span>{tCommon("loading")}</span>
                    </div>
                  ) : tagItems.length === 0 ? (
                    <p className="px-2.5 py-3 text-center text-xs text-muted-foreground">
                      {t("noTagsFound")}
                    </p>
                  ) : (
                    tagItems.map((tag) => {
                      const selected = tagParam === tag.slug;
                      return (
                        <button
                          key={tag.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setPickedTag(tag);
                            updateParam("tag", tag.slug);
                            setTagOpen(false);
                            setTagSearch("");
                          }}
                          className={cn(
                            "flex w-full cursor-pointer items-center justify-between gap-2 rounded-sm px-2.5 py-1.5 text-left text-sm transition-colors hover:bg-muted",
                            selected && "font-medium",
                          )}
                        >
                          <span className="truncate">#{tag.name}</span>
                          {selected ? <Check className="h-4 w-4 shrink-0 text-primary" /> : null}
                        </button>
                      );
                    })
                  )}
                </div>
              </PopoverContent>
            </Popover>
          </div>

          <div className="space-y-1.5">
            <Label>{t("difficultyLabel")}</Label>
            <Select value={difficultyParam} onValueChange={(v) => updateParam("difficulty", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t("allDifficulties")}</SelectItem>
                <SelectItem value="easy">{tDiff("easy")}</SelectItem>
                <SelectItem value="medium">{tDiff("medium")}</SelectItem>
                <SelectItem value="hard">{tDiff("hard")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>{t("maxTimeLabel")}</Label>
            <Select value={maxTimeParam} onValueChange={(v) => updateParam("maxTime", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="any">{t("anyTime")}</SelectItem>
                <SelectItem value="30">{t("upTo30")}</SelectItem>
                <SelectItem value="60">{t("upTo60")}</SelectItem>
                <SelectItem value="120">{t("upTo120")}</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label>{t("sortLabel")}</Label>
            <Select value={sortParam} onValueChange={(v) => updateParam("sort", v)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">{t("sortLatest")}</SelectItem>
                <SelectItem value="popular">{t("sortPopular")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <div className="space-y-3">
        {activeChips.length > 0 ? (
          <ul className="flex flex-wrap items-center gap-1.5" aria-label={t("activeFiltersAria")}>
            {activeChips.map((chip) => (
              <li key={chip.key}>
                <Badge variant="secondary" className="gap-1 py-1 pr-1.5 pl-2.5">
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    onClick={chip.onRemove}
                    aria-label={t("removeFilterAria", { filter: chip.label })}
                    className="inline-flex h-4 w-4 cursor-pointer items-center justify-center rounded-full text-xs leading-none transition-colors hover:bg-foreground/10 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    ×
                  </button>
                </Badge>
              </li>
            ))}
          </ul>
        ) : null}

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <SlidersHorizontal className="h-4 w-4" />
            {t("resultsCount", { count: data?.total ?? 0 })}
            {isFetching && !isLoading ? (
              <Loader2
                className="h-3.5 w-3.5 animate-spin text-primary"
                aria-label={tCommon("loading")}
              />
            ) : null}
          </span>
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKELETON_IDS.map((id) => (
            <Card key={id} className="flex h-full flex-col overflow-hidden">
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="flex flex-1 flex-col justify-between gap-3 p-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-4/5" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
                <div className="space-y-2 pt-2">
                  <div className="flex gap-1.5">
                    <Skeleton className="h-5 w-16 rounded-full" />
                    <Skeleton className="h-5 w-20 rounded-full" />
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-2.5">
                    <Skeleton className="h-3.5 w-20" />
                    <Skeleton className="h-3.5 w-24" />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (data?.items.length ?? 0) === 0 ? (
        <Card
          className={cn(
            "animate-fade-in-up flex flex-col items-center justify-center gap-3 border-dashed p-12 text-center transition-opacity duration-200",
            isFetching && "opacity-60",
          )}
        >
          <h2 className="font-editorial text-xl font-semibold">{t("emptyTitle")}</h2>
          <p className="max-w-md text-sm text-muted-foreground">{t("emptyDescription")}</p>
          <Button variant="outline" onClick={resetAll}>
            {t("resetFilters")}
          </Button>
        </Card>
      ) : (
        <div
          key={resultsSignature}
          className={cn(
            "animate-fade-in-up grid grid-cols-1 gap-5 transition-opacity duration-200 sm:grid-cols-2 lg:grid-cols-3",
            isFetching && "opacity-60",
          )}
        >
          {data?.items.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </main>
  );
}
