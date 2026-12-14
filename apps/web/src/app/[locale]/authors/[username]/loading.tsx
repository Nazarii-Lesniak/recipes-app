import { RecipeCardSkeleton } from "@/entities/recipe/ui/recipe-card-skeleton";
import { Skeleton } from "@/shared/ui";

export default function AuthorLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8 md:py-12">
      <section className="flex items-center gap-4">
        <Skeleton className="h-16 w-16 shrink-0 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-32 rounded-md" />
          <Skeleton className="h-9 w-56 rounded-md" />
          <Skeleton className="h-4 w-40 rounded-md" />
        </div>
      </section>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {["a1", "a2", "a3", "a4", "a5", "a6"].map((id) => (
          <RecipeCardSkeleton key={id} />
        ))}
      </div>
    </main>
  );
}
