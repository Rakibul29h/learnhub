"use client";

import React, { useState } from "react";
import ProtectedRoute from "./auth/ProtectedRoute";
import {
  BookOpen,
  CheckCircle2,
  Layout,
  List,
  Settings,
  Trash2,
  Users,
} from "lucide-react";
import Button from "./button/Button";
import IcourseCard from "./IcourseCard";
import { deleteCourse, updateCourse } from "@/actions/server/courses";
import { useApp } from "@/context/AppContext";
import EditCourseModal from "./EditCourseModal";

const ManageCoursePageClient = ({ initialCourses, userEmail }) => {
  const [view, setView] = useState("grid");
  const { showNotification } = useApp();
  const [deleteCandidate, setDeleteCandidate] = useState(null);
  const [editCourse, setEditCourse] = useState(null);
  const [courses, setCourses] = useState(initialCourses || []);
  const [loading, setLoading] = useState(true);
  const stats = [
    {
      label: "Total Courses",
      value: courses.length,
      icon: <BookOpen className="text-primary" />,
    },
    {
      label: "Total Students",
      value: Array.isArray(courses)
        ? courses
            .reduce((acc, c) => acc + (c.students || 0), 0)
            .toLocaleString()
        : 0,
      icon: <Users className="text-secondary" />,
    },
    {
      label: "Published",
      value: Array.isArray(courses)
        ? courses.filter((c) => c.status === "Published").length
        : 0,
      icon: <CheckCircle2 className="text-success" />,
    },
    {
      label: "Drafts",
      value: Array.isArray(courses)
        ? courses.filter((c) => c.status === "Draft").length
        : 0,
      icon: <Settings className="text-base-content/40" />,
    },
  ];

  const handleDeleteCourse = async (id) => {
    try {
      const res = await deleteCourse(userEmail, id);
      setCourses((prev) => prev.filter((c) => c._id !== id));
      showNotification("Course deleted successfully.");
    } catch (error) {
      showNotification("Something went wrong! Please try again.");
    }
  };

  const handleUpdateCourse = async (updatedData) => {
  try {
    const res = await updateCourse(
      userEmail,
      editCourse._id,
      updatedData
    );

    // if (res.success) {
      showNotification("Updated Successfully!");

      setCourses((prev) =>
        prev.map((c) =>
          c._id === editCourse._id ? { ...c, ...updatedData } : c
        )
      );

      setEditCourse(null);
    // } else {
    //   showNotification(res.message);
    // }
  } catch (err) {
    showNotification("Update failed");
    console.error(err)
  }

};
  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-6 py-12 bg-base-100 text-base-content">
        {/* Header */}
        <div className="flex items-center justify-between mb-10 pt-10">
          <div>
            <h1 className="text-3xl font-bold mb-1">My Instructor Dashboard</h1>
            <p className="text-base-content/60">
              Manage your content and monitor student engagement.
            </p>
          </div>

          {/* View Toggle */}
          <div className="flex items-center gap-2 border border-base-300 p-1 rounded-xl">
            <button
              onClick={() => setView("grid")}
              className={`p-2 rounded-lg ${
                view === "grid"
                  ? "bg-base-200 shadow-sm"
                  : "text-base-content/40"
              }`}
            >
              <Layout size={20} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-2 rounded-lg ${
                view === "list"
                  ? "bg-base-200 shadow-sm"
                  : "text-base-content/40"
              }`}
            >
              <List size={20} />
            </button>
          </div>
        </div>

        <>
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
            {stats.map((s, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-base-300 shadow-sm"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-base-content/60">
                    {s.label}
                  </span>
                  <div className="w-8 h-8 bg-base-200 rounded-lg flex items-center justify-center">
                    {s.icon}
                  </div>
                </div>
                <p className="text-2xl font-bold">{s.value}</p>
              </div>
            ))}
          </div>

          {/* Courses */}
          <div
            className={
              view === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {courses?.map((course) => (
              <IcourseCard
                key={course._id}
                course={course}
                viewType={view}
                onAction={(type, c) => {
                  if (type === "delete") setDeleteCandidate(c);
                  if (type === "update") setEditCourse(c);
                }}
              />
            ))}
          </div>
        </>

        {/* Delete Modal */}
        {deleteCandidate && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div
              className="absolute inset-0 bg-neutral/60 backdrop-blur-sm"
              onClick={() => setDeleteCandidate(null)}
            />
            <div className="relative w-full max-w-md rounded-3xl p-8 shadow-2xl border border-base-300 bg-base-100">
              <div className="w-16 h-16 bg-error/10 text-error rounded-full flex items-center justify-center mb-6 mx-auto">
                <Trash2 size={32} />
              </div>

              <h2 className="text-2xl font-bold text-center mb-2">
                Delete Course?
              </h2>

              <p className="text-center text-base-content/60 mb-8">
                Are you sure you want to delete{" "}
                <span className="font-semibold">{deleteCandidate.title}</span>?
                This action cannot be undone.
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
                  className="flex-1"
                  onClick={() => {
                    handleDeleteCourse(deleteCandidate._id);
                    setDeleteCandidate(null);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* update Modal */}
        {editCourse && (
          <EditCourseModal
            course={editCourse}
            onClose={() => setEditCourse(null)}
            onSave={handleUpdateCourse}
          />
        )}
      </div>
    </ProtectedRoute>
  );
};

export default ManageCoursePageClient;
