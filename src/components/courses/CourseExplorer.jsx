"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import CourseSidebar from "./CourseSidebar";
import CourseGrid from "./CourseGrid";
import EmptyState from "./EmptyState";
import CourseHeader from "./CourseHeader";

const CourseExplorer = ({ initialCourses }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const searchParams = useSearchParams();

  // Sync with query parameters
  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    if (categoryQuery) {
      setActiveCategory(categoryQuery);
    }
  }, [searchParams]);

  // Optimized filtering
  const filteredCourses = useMemo(() => {
    return initialCourses.filter((c) => {
      const matchesSearch = c.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || c.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [initialCourses, searchTerm, activeCategory]);

  const handleClearFilters = useCallback(() => {
    setSearchTerm("");
    setActiveCategory("All");
  }, []);

  return (
    <>
      <CourseHeader resultsCount={filteredCourses.length} />

      <div className="flex flex-col gap-8 lg:flex-row">
        <CourseSidebar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <main className="grow">
          {filteredCourses.length > 0 ? (
            <CourseGrid courses={filteredCourses} />
          ) : (
            <EmptyState onClearFilters={handleClearFilters} />
          )}
        </main>
      </div>
    </>
  );
};

export default CourseExplorer;
