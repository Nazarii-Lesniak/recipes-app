import { RecipeCardSkeleton } from "@/entities/recipe/ui/recipe-card-skeleton";
import { Skeleton } from "@/shared/ui";

export default function LocaleLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-14 px-4 py-8 md:py-12">
      <section className="rounded-2xl border border-border bg-card p-6 md:p-12">
        <div className="max-w-2xl space-y-5">
          <Skeleton className="h-10 w-3/4 rounded-md sm:h-12" />
          <div className="space-y-2">
            <Skeleton className="h-5 w-full rounded-md" />
            <Skeleton className="h-5 w-2/3 rounded-md" />
          </div>
          <div className="flex flex-wrap gap-3 pt-2">
            <Skeleton className="h-11 w-36 rounded-md" />
            <Skeleton className="h-11 w-40 rounded-md" />
            <Skeleton className="h-11 w-44 rounded-md" />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-44 rounded-md" />
          <Skeleton className="h-9 w-28 rounded-md" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {["l1", "l2", "l3", "l4", "l5", "l6"].map((id) => (
            <RecipeCardSkeleton key={id} />
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-48 rounded-md" />
          <Skeleton className="h-9 w-28 rounded-md" />
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {["p1", "p2", "p3", "p4", "p5", "p6"].map((id) => (
            <RecipeCardSkeleton key={id} />
          ))}
        </div>
      </section>
    </main>
  );
}
