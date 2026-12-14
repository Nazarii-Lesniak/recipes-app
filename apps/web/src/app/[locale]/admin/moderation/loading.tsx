import { Card, Skeleton } from "@/shared/ui";

export default function AdminModerationLoading() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-6 px-4 py-8">
      <Skeleton className="h-9 w-56 rounded-md" />
      <div className="flex gap-2">
        <Skeleton className="h-10 w-32 rounded-md" />
        <Skeleton className="h-10 w-28 rounded-md" />
      </div>
      <div className="space-y-3">
        {["mod1", "mod2", "mod3", "mod4"].map((id) => (
          <Card key={id} className="flex flex-wrap items-center justify-between gap-4 p-4">
            <div className="space-y-2">
              <Skeleton className="h-6 w-56 rounded-md" />
              <Skeleton className="h-3.5 w-28 rounded-md" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-9 w-24 rounded-md" />
              <Skeleton className="h-9 w-24 rounded-md" />
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
