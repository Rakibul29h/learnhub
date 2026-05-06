import React from "react";
import SkeletonCard from "@/components/courses/SkeletonCard";

export default function Loading() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 bg-base-100 text-base-content">
      {/* Header Skeleton */}
      <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end pt-10">
        <div className="space-y-2">
          <div className="skeleton h-10 w-64"></div>
          <div className="skeleton h-5 w-96"></div>
        </div>
        <div className="skeleton h-5 w-32"></div>
      </div>

      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Sidebar Skeleton */}
        <aside className="w-full flex-shrink-0 space-y-8 lg:w-64">
          <div className="skeleton h-12 w-full rounded-xl"></div>
          <div className="space-y-4">
            <div className="skeleton h-6 w-32"></div>
            <div className="space-y-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="skeleton h-10 w-full rounded-lg"></div>
              ))}
            </div>
          </div>
        </aside>

        {/* Grid Skeleton */}
        <main className="flex-grow">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
