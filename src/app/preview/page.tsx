import { Suspense } from "react";
import PreviewClient from "./preview-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function PreviewPage() {
  return (
    <Suspense fallback={<PreviewSkeleton />}>
      <PreviewClient />
    </Suspense>
  );
}

function PreviewSkeleton() {
  return (
    <div className="flex flex-col h-screen bg-muted/40">
      <header className="p-4 border-b flex justify-between items-center bg-background">
        <Skeleton className="h-8 w-48" />
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
          <Skeleton className="h-10 w-24" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </header>
      <main className="flex-1 flex items-center justify-center p-8">
        <div className="flex items-center gap-8">
          <Skeleton className="h-12 w-12 rounded-full" />
          <Skeleton className="w-[350px] h-[437px] rounded-lg" />
          <Skeleton className="h-12 w-12 rounded-full" />
        </div>
      </main>
      <footer className="p-4 flex justify-center items-center bg-background border-t">
        <Skeleton className="h-6 w-20" />
      </footer>
    </div>
  );
}
