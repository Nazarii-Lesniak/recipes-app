import { Card, Skeleton } from "@/shared/ui";

export default function ProfileLoading() {
  return (
    <main className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8">
      <Skeleton className="h-9 w-44 rounded-md" />

      <Card className="space-y-5 p-6">
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>
        <div className="space-y-1.5">
          <Skeleton className="h-4 w-32 rounded-md" />
          <Skeleton className="h-10 w-full rounded-md" />
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {["p1", "p2", "p3"].map((id) => (
            <div key={id} className="space-y-1.5">
              <Skeleton className="h-4 w-24 rounded-md" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          ))}
        </div>
        <Skeleton className="h-10 w-28 rounded-md" />
      </Card>

      <Card className="space-y-4 p-6">
        <div className="space-y-2">
          <Skeleton className="h-6 w-48 rounded-md" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>
        <Skeleton className="h-10 w-44 rounded-md" />
      </Card>
    </main>
  );
}
