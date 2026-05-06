import React from "react";
import CourseExplorer from "@/components/courses/CourseExplorer";
import { getCourses } from "@/actions/server/courses";

export default async function CourseListingPage() {
  let courses = await getCourses();

  // ✅ FIX: assign mapped result
  courses = courses.map((course) => ({
    ...course,
    _id: course._id.toString(),
  }));

  return (
    <div className="relative min-h-screen bg-base-100 text-base-content overflow-hidden">

      {/* 🌈 Gradient Background (Light + Dark Friendly) */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl opacity-40" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-40" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-14">

        {/* 🔥 HERO SECTION */}
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Explore Courses
          </h1>
          <p className="mt-4 text-base-content/60 max-w-2xl mx-auto">
            Learn in-demand skills from industry experts. Browse high-quality courses
            and level up your career today.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            <div className="px-5 py-3 rounded-xl bg-base-200 shadow-sm border border-base-300">
              <p className="text-xl font-bold">{courses.length}</p>
              <p className="text-xs text-base-content/60">Courses</p>
            </div>

            <div className="px-5 py-3 rounded-xl bg-base-200 shadow-sm border border-base-300">
              <p className="text-xl font-bold">
                {courses.reduce((acc, c) => acc + (c.students || 0), 0)}
              </p>
              <p className="text-xs text-base-content/60">Students</p>
            </div>

            <div className="px-5 py-3 rounded-xl bg-base-200 shadow-sm border border-base-300">
              <p className="text-xl font-bold">4.5+</p>
              <p className="text-xs text-base-content/60">Avg Rating</p>
            </div>
          </div>
        </div>

        {/* 🔎 COURSE LIST */}
        <div className="bg-base-100/70 backdrop-blur-xl border border-base-300 rounded-3xl shadow-xl p-6 md:p-8">
          <CourseExplorer initialCourses={courses} />
        </div>
      </div>
    </div>
  );
}