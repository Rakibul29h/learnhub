import React from "react";

const CourseHeader = ({ resultsCount }) => {
  return (
    <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end pt-10">
      <div>
        <h1 className="mb-2 text-4xl font-bold text-base-content">
          Explore All Courses
        </h1>
        <p className="text-base-content/70">
          Discover new skills with our extensive catalog of professional
          courses.
        </p>
      </div>

      <div className="text-sm font-medium text-base-content/60">
        <span>{resultsCount} results found</span>
      </div>
    </div>
  );
};

export default CourseHeader;
