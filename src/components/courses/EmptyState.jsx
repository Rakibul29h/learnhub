import React from "react";
import { Search } from "lucide-react";
import Button from "@/components/button/Button";

const EmptyState = ({ onClearFilters }) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-base-300 bg-base-200/50 py-20 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-base-300 text-base-content/40">
        <Search size={32} />
      </div>

      <h3 className="mb-2 text-xl font-bold text-base-content">
        No courses found
      </h3>

      <p className="mb-6 text-base-content/60">
        Try adjusting your filters or search terms.
      </p>

      <Button variant="ghost" onClick={onClearFilters} className="text-primary">
        Clear all filters
      </Button>
    </div>
  );
};

export default EmptyState;
