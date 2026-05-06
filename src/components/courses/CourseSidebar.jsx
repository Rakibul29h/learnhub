import React from "react";
import { Search, Filter } from "lucide-react";

import Button from "@/components/button/Button";
import { CATEGORIES } from "@/data/courses";

const CourseSidebar = ({
  searchTerm,
  setSearchTerm,
  activeCategory,
  setActiveCategory,
}) => {
  return (
    <aside className="w-full shrink-0 space-y-8 lg:w-64">
      {/* Search */}
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40"
          size={18}
        />
        <input
          type="text"
          placeholder="Search courses..."
          className="
            w-full rounded-xl border px-10 py-3 outline-none transition-all
            bg-base-100 text-base-content border-base-300
            placeholder:text-base-content/30
            focus:border-primary
          "
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Categories */}
      <div>
        <h3 className="mb-4 flex items-center gap-2 font-bold text-base-content">
          <Filter size={18} />
          Categories
        </h3>

        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "primary" : "ghost"}
              onClick={() => setActiveCategory(cat)}
              className={`justify-start transition-all ${
                activeCategory !== cat
                  ? "text-base-content/70 hover:bg-base-200 hover:text-primary"
                  : ""
              }`}
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default CourseSidebar;
