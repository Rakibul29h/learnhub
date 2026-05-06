import React from "react";

const SkeletonCard = () => {
  return (
    <div className="bg-base-100 border border-base-300 rounded-2xl overflow-hidden shadow-sm">
      <div className="skeleton h-48 w-full rounded-none"></div>
      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2">
          <div className="skeleton h-6 w-6 rounded-full shrink-0"></div>
          <div className="skeleton h-4 w-24"></div>
        </div>
        <div className="skeleton h-6 w-full"></div>
        <div className="skeleton h-6 w-2/3"></div>
        <div className="flex justify-between items-center pt-4">
          <div className="skeleton h-8 w-20"></div>
          <div className="skeleton h-10 w-28 rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;
