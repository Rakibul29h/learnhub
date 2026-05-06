import React from "react";

import CourseExplorer from "@/components/courses/CourseExplorer";
import { getCourses } from "@/actions/server/courses";

export default async function CourseListingPage () {
  // In a real app, you might fetch data from an API here
  let courses = await getCourses()
  courses.map((course) => ({
    ...course,
    _id: course._id.toString(),
  }));;

  return (
    <div className="relative min-h-screen bg-base-100 text-base-content overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-50">
        <div className="absolute top-40 left-0 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-40 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-12">
        <CourseExplorer initialCourses={courses} />
      </div>
    </div>
  );
}