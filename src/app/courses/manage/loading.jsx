"use client";

import React from "react";

/* =========================
   STATS SKELETON
========================= */
const StatsSkeleton = () => {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
      {[1, 2, 3, 4].map((i) => (
        <div
          key={i}
          className="p-6 rounded-2xl border border-base-300 animate-pulse"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="h-4 w-24 bg-base-300 rounded"></div>
            <div className="w-8 h-8 bg-base-300 rounded-lg"></div>
          </div>
          <div className="h-6 w-16 bg-base-300 rounded"></div>
        </div>
      ))}
    </div>
  );
};

/* =========================
   GRID CARD SKELETON
========================= */
const GridSkeleton = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="bg-base-100 border border-base-200 rounded-3xl overflow-hidden animate-pulse"
        >
          {/* image */}
          <div className="h-48 bg-base-300"></div>

          <div className="p-5 space-y-4">
            <div className="h-4 w-3/4 bg-base-300 rounded"></div>
            <div className="h-3 w-1/2 bg-base-300 rounded"></div>

            <div className="flex justify-between items-center">
              <div className="h-6 w-16 bg-base-300 rounded"></div>
              <div className="h-8 w-24 bg-base-300 rounded"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

/* =========================
   LIST SKELETON
========================= */
const ListSkeleton = () => {
  return (
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className="flex items-center gap-4 p-4 border border-base-300 rounded-xl animate-pulse"
        >
          <div className="w-24 h-14 bg-base-300 rounded-lg"></div>

          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/2 bg-base-300 rounded"></div>
            <div className="h-3 w-1/3 bg-base-300 rounded"></div>
          </div>

          <div className="w-20 h-8 bg-base-300 rounded"></div>
        </div>
      ))}
    </div>
  );
};

/* =========================
   MAIN EXPORT
========================= */
export default function ManageCoursesSkeleton({ view = "grid" }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
    
      <StatsSkeleton />

      
      {view === "grid" ? <GridSkeleton /> : <ListSkeleton />}
    </div>
  );
}