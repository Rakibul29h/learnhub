import React from "react";

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100">
      <div className="flex flex-col items-center gap-4">
        <div className="loading loading-spinner loading-lg text-primary"></div>
        <p className="text-base-content/60 font-medium animate-pulse">
          Loading LearnHub...
        </p>
      </div>
    </div>
  );
}
