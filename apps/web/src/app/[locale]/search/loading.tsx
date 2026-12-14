import { RecipeCardSkeleton } from "@/entities/recipe/ui/recipe-card-skeleton";
import { Card, Skeleton } from "@/shared/ui";

export default function SearchLoading() {
  return (
    <main className="mx-auto w-full max-w-6xl space-y-8 px-4 py-8">
      <div className="space-y-2">
        <Skeleton className="h-9 w-48 rounded-md" />
        <Skeleton className="h-4 w-72 rounded-md" />
      </div>

      <Card className="space-y-5 p-5">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Skeleton className="h-10 flex-1 rounded-md" />
          <Skeleton className="h-10 w-24 rounded-md" />
          <Skeleton className="h-10 w-36 rounded-md" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {["f1", "f2", "f3", "f4", "f5"].map((id) => (
            <div key={id} className="space-y-1.5">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          ))}
        </div>
      </Card>

      <Skeleton className="h-5 w-36 rounded-md" />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {["s1", "s2", "s3", "s4", "s5", "s6"].map((id) => (
          <RecipeCardSkeleton key={id} />
        ))}
      </div>
    </main>
  );
}
