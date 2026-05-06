import React from "react";
import Link from "next/link";
import CourseCard from "./CourseCard";
import Button from "./button/Button";
import SectionHeader from "./SectionHeader";
import { getCourses } from "@/actions/server/courses";

const PopularCourses = async() => {
  // Show top 3 published courses as "Popular"
   const courses= await getCourses()
   const popularCourses= courses.filter((c) => c.status === "Published")
    .slice(0, 3);

  return (
    <section className="max-w-7xl mx-auto px-6 pt-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <SectionHeader 
          title="Popular Courses" 
          subtitle="Join thousands of students in our most loved courses."
          className="mb-0"
        />

        <Link href="/courses">
          <Button variant="outline" className="hidden md:flex">
            View All Courses
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {popularCourses.map((course) => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>

      <div className="mt-12 text-center md:hidden">
        <Link href="/courses">
          <Button variant="outline" className="w-full">
            View All Courses
          </Button>
        </Link>
      </div>
    </section>
  );
};

export default PopularCourses;
