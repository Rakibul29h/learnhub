"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Users,
  CheckCircle2,
  Settings,
  Layout,
  List,
  Trash2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import CourseCard from "@/components/CourseCard";
import Button from "@/components/button/Button";
import ProtectedRoute from "@/components/auth/ProtectedRoute";

export default function ManageCoursesPage() {
  const {user, courses, handleDeleteCourse } = useApp();
  const [view, setView] = useState("grid");
  const [deleteCandidate, setDeleteCandidate] = useState(null);


  const stats = [
    {
      label: "Total Courses",
      value: courses.length,
      icon: <BookOpen className="text-primary" />,
    },
    {
      label: "Total Students",
      value: courses.reduce((acc, c) => acc + c.students, 0).toLocaleString(),
      icon: <Users className="text-secondary" />,
    },
    {
      label: "Published",
      value: courses.filter((c) => c.status === "Published").length,
      icon: <CheckCircle2 className="text-success" />,
    },
    {
      label: "Drafts",
      value: courses.filter((c) => c.status === "Draft").length,
      icon: <Settings className="text-base-content/40" />,
    },
  ];

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-6 py-12 bg-base-100 text-base-content">
        <div className="flex items-center justify-between mb-10 pt-10">
          <div>
            <h1 className="text-3xl font-bold text-base-content mb-1">
              My Instructor Dashboard
            </h1>
            <p className="text-base-content/60">
              Manage your content and monitor student engagement.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-base-100 border border-base-300 p-1 rounded-xl">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg transition-all ${
                view === "grid"
                  ? "bg-base-200 text-base-content shadow-sm"
                  : "text-base-content/40"
              }`}
            >
              <Layout size={20} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg transition-all ${
                view === "list"
                  ? "bg-base-200 text-base-content shadow-sm"
                  : "text-base-content/40"
              }`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-base-100 p-6 rounded-2xl border border-base-300 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-base-content/60">
                  {s.label}
                </span>
                <div className="w-8 h-8 bg-base-200 rounded-lg flex items-center justify-center">
                  {s.icon}
                </div>
              </div>
              <p className="text-2xl font-bold text-base-content">{s.value}</p>
            </div>
          ))}
        </div>

        <div
          className={
            view === "grid"
              ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              : "space-y-4"
          }
        >
          {courses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              viewType={view}
              onAction={(type, c) => type === "delete" && setDeleteCandidate(c)}
            />
          ))}
        </div>

        {/* Delete Modal */}
        {deleteCandidate && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-neutral/60 backdrop-blur-sm"
              onClick={() => setDeleteCandidate(null)}
            />
            <div className="relative bg-base-100 w-full max-w-md rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-200 border border-base-300">
              <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6 mx-auto">
                <Trash2 size={32} />
              </div>
              <h2 className="text-2xl font-bold text-center text-base-content mb-2">
                Delete Course?
              </h2>
              <p className="text-center text-base-content/60 mb-8">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-base-content">
                  {deleteCandidate.title}
                </span>
                ? This action cannot be undone.
              </p>
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  className="flex-1"
                  onClick={() => setDeleteCandidate(null)}
                >
                  Cancel
                </Button>
                <Button
                  variant="error"
                  className="flex-1 shadow-lg shadow-error/20"
                  onClick={() => {
                    handleDeleteCourse(deleteCandidate.id);
                    setDeleteCandidate(null);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
