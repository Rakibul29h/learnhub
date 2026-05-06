import React from "react";
import {
  Star,
  Clock,
  Users,
  Globe,
  Calendar,
  CheckCircle,
  PlayCircle,
  Award,
} from "lucide-react";

import Button from "@/components/button/Button";
import Badge from "@/components/Badge";
import InstructorBadge from "@/components/InstructorBadge";
import EnrollCard from "@/components/courses/EnrollCard";
import Link from "next/link";
import { getSingleCourses } from "@/actions/server/courses";


export default async function CourseDetailsPage({ params }) {
  const { id } = await params;
  
  const course = await getSingleCourses(id);
  console.log(course)

  if (!course) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-base-100 text-base-content">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course not found</h2>
          <Link href="/courses">
            <Button>Go Back to Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-base-100 text-base-content">
      {/* COURSE HERO */}
      <div className="bg-base-200 text-base-content py-16 border-b border-base-300">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge variant="primary">{course.category}</Badge>
              <Badge variant="success">{course.level}</Badge>
            </div>

            <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
              {course.title}
            </h1>

            <p className="text-lg text-base-content/70 max-w-2xl">
              Master the essentials and advanced concepts of {course.category}{" "}
              with our industry-leading curriculum designed for modern professionals.
            </p>

            <div className="flex flex-wrap items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Star className="text-warning" size={18} fill="currentColor" />
                <span className="font-bold">{course.rating}</span>
                <span className="text-base-content/60">( reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-base-content/70">
                <Users size={18} />
                <span> students enrolled</span>
              </div>
            </div>

            <InstructorBadge name={course.instructor_name} size="lg" className="pt-4" />
          </div>

          {/* FLOATING ENROLL CARD (Mobile view will show it here) */}
          <div className="hidden lg:block">
            <EnrollCard course={course} />
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          {/* WHAT YOU WILL LEARN */}
          <div className="p-8 rounded-3xl border border-base-300 bg-base-100 shadow-sm">
            <h2 className="text-2xl font-bold mb-6">What you'll learn</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(course.learningPoints && course.learningPoints.length > 0
                ? course.learningPoints
                : [
                    "Comprehensive understanding of core principles",
                    "Advanced techniques used by industry experts",
                    "Real-world project implementation",
                    "Best practices and common pitfalls",
                  ]
              ).map((item, i) => (
                <div key={i} className="flex gap-3">
                  <CheckCircle className="text-success shrink-0" size={20} />
                  <span className="text-base-content/80 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* DESCRIPTION */}
          <div>
            <h2 className="text-2xl font-bold mb-6">Description</h2>
            <div className="prose prose-slate dark:prose-invert max-w-none text-base-content/70">
              <p className="whitespace-pre-wrap">
                {course.description ||
                  `This course is designed to take you from a basic understanding to mastery. 
                Whether you're looking to advance your career or start a new project, 
                this comprehensive guide covers everything you need.`}
              </p>
            </div>
          </div>

          {/* FEATURES GRID */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <PlayCircle />, label: "24h Content", sub: "On-demand" },
              { icon: <Globe />, label: "English", sub: "Subtitles" },
              { icon: <Calendar />, label: "Lifetime", sub: "Full access" },
              { icon: <Award />, label: "Certificate", sub: "Upon completion" },
            ].map((f, i) => (
              <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl bg-base-200">
                <div className="text-primary mb-2">{f.icon}</div>
                <p className="font-bold text-sm">{f.label}</p>
                <p className="text-[10px] opacity-60">{f.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* SIDEBAR (Enroll card on mobile) */}
        <div className="lg:hidden">
           <EnrollCard course={course} />
        </div>
      </div>
    </div>
  );
}

