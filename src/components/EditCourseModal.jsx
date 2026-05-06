"use client";

import { useState } from "react";
import Button from "./button/Button";
import {
  BookOpen,
  CheckCircle,
  Plus,
  Trash2,
} from "lucide-react";
import { CATEGORIES } from "@/data/courses";

export default function EditCourseModal({ course, onClose, onSave }) {
  const [formData, setFormData] = useState(course);
  const [learningPoints, setLearningPoints] = useState(
    course.learningPoints?.length ? course.learningPoints : [""]
  );

  const addPoint = () =>
    setLearningPoints([...learningPoints, ""]);

  const removePoint = (index) =>
    setLearningPoints(learningPoints.filter((_, i) => i !== index));

  const handlePointChange = (index, value) => {
    const updated = [...learningPoints];
    updated[index] = value;
    setLearningPoints(updated);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const inputClass =
    "input input-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none border-base-300";

  const selectClass =
    "select select-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none border-base-300";

  const textareaClass =
    "textarea textarea-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none border-base-300";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl bg-base-100 rounded-2xl shadow-xl flex flex-col max-h-[70vh] overflow-hidden">

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          <h2 className="text-xl font-bold">
            Update Course
          </h2>

          {/* BASIC INFO */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <BookOpen size={20} />
              <h3 className="font-semibold">
                Basic Information
              </h3>
            </div>

            <input
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              className={inputClass}
              placeholder="Course Title"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <select
                name="category"
                value={formData.category || ""}
                onChange={handleChange}
                className={selectClass}
              >
                {CATEGORIES.filter((c) => c !== "All").map(
                  (c) => (
                    <option key={c}>{c}</option>
                  )
                )}
              </select>

              <select
                name="level"
                value={formData.level || ""}
                onChange={handleChange}
                className={selectClass}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                name="price"
                value={formData.price || ""}
                onChange={handleChange}
                className={inputClass}
                type="number"
                placeholder="Price"
              />

              <input
                name="duration"
                value={formData.duration || ""}
                onChange={handleChange}
                className={inputClass}
                placeholder="Duration"
              />
            </div>
          </div>

          {/* LEARNING POINTS */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <CheckCircle size={20} />
              <h3 className="font-semibold">
                What will students learn?
              </h3>
            </div>

            {learningPoints.map((point, index) => (
              <div key={index} className="flex gap-2">
                <input
                  value={point}
                  onChange={(e) =>
                    handlePointChange(index, e.target.value)
                  }
                  className={inputClass}
                  placeholder={`Point ${index + 1}`}
                />

                <button
                  type="button"
                  onClick={() => removePoint(index)}
                  className="btn btn-error btn-sm"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={addPoint}
              className="btn btn-outline btn-sm"
            >
              <Plus size={16} /> Add Point
            </button>
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-2">
            <textarea
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              className={textareaClass}
              rows={4}
              placeholder="Course Description"
            />
          </div>
        </div>

        {/* FOOTER (FIXED) */}
        <div className="p-4 border-t border-base-300 flex justify-end gap-2 bg-base-100">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>

          <Button
            onClick={() =>
              onSave({
                ...formData,
                learningPoints: learningPoints.filter(
                  (p) => p.trim() !== ""
                ),
              })
            }
          >
            Save Changes
          </Button>
        </div>
      </div>
    </div>
  );
}