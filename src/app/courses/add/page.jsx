"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  BookOpen,
  Plus,
  Trash2,
  CheckCircle,
  Upload,
  Image as ImageIcon,
  X,
  Loader2,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { CATEGORIES } from "@/data/courses";
import Button from "@/components/button/Button";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { imageUpload } from "@/lib/Utility";
import { postCourse } from "@/actions/server/courses";

export default function AddCoursePage() {
  const router = useRouter();
  const fileInputRef = useRef(null);
  const { handleAddCourse, showNotification,user } = useApp();

    console.log(user)
 const instructor_email=user?.email;
 const istructor_name=user?.name || user?.displayName;

  const [formData, setFormData] = useState({
    title: "",
    instructor: "Guest User",
    category: "Development",
    level: "Beginner",
    price: "",
    duration: "",
    description: "",
    image: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [learningPoints, setLearningPoints] = useState(["", "", ""]);

  const handlePointChange = (index, value) => {
    const newPoints = [...learningPoints];
    newPoints[index] = value;
    setLearningPoints(newPoints);
  };

  const addPoint = () => setLearningPoints([...learningPoints, ""]);
  const removePoint = (index) =>
    setLearningPoints(learningPoints.filter((_, i) => i !== index));

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showNotification("Image must be smaller than 2MB.");
      return;
    }
    setImageFile(file);
    const reader = new FileReader();
    reader.onloadend = () => setImagePreview(reader.result);
    reader.readAsDataURL(file);
  };



 


  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    setFormData((prev) => ({ ...prev, image: "" }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const submitter= async(status)=>{
     setIsSubmitting(true);
    try {
      const imageUrl = imageFile ? await imageUpload(imageFile) : null;
      
       if (status === "Published" && !imageUrl) {
      showNotification("Please upload a course thumbnail.");
      setIsSubmitting(false);
      return;
    }


      const coursePayload = {
        title: formData.title,
        instructor: formData.instructor,
        instructor_email,
        istructor_name,
        category: formData.category,
        level: formData.level,
        price: parseFloat(formData.price) || 0,
        originalPrice: (parseFloat(formData.price) || 0) * 1.25,
        duration: formData.duration,
        description: formData.description,
        image: imageUrl,  
        learningPoints: learningPoints.filter((p) => p.trim() !== ""),
        rating: 4.5,
        reviews: 0,
        students: 0,
        status,
        createdAt: new Date(),
      };

    
    const result = await postCourse(coursePayload);

    if (!result.success) {
      showNotification(result.message);
      return;
    }

    showNotification(
      status === "Draft"
        ? "Draft saved successfully"
        : "Course published successfully"
    );

      router.push("/courses/manage");
    } catch (err) {
      console.error(err);
      showNotification("Something went wrong. Please try again");
    } finally {
      setIsSubmitting(false);
    }
  }
 

  const inputClass =
    "input input-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none focus:outline-none focus:ring-0 ring-0 border-base-300";
  const selectClass =
    "select select-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none focus:outline-none focus:ring-0 ring-0 border-base-300";
  const textareaClass =
    "textarea textarea-bordered w-full bg-base-200 focus:bg-base-100 focus:border-primary transition-all outline-none focus:outline-none focus:ring-0 ring-0 border-base-300";

  return (
    <ProtectedRoute>
      <div className="max-w-4xl mx-auto px-6 py-12 bg-base-100 text-base-content">
        <div className="mb-8 pt-10 text-center md:text-left">
          <h1 className="text-3xl font-bold text-base-content mb-2">
            Create New Course
          </h1>
          <p className="text-base-content/60">
            Publish your expertise and reach thousands of students worldwide.
          </p>
        </div>

        <form onSubmit={(e) => {
    e.preventDefault();
    submitter("Published");
  }} className="space-y-8">
          {/* BASIC INFO */}
          <div className="bg-base-100 p-8 rounded-3xl border border-base-300 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-primary mb-2">
              <BookOpen size={24} />
              <h2 className="text-xl font-bold text-base-content">
                Basic Information
              </h2>
            </div>

            <div className="space-y-6">
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/80">
                    Course Title *
                  </span>
                </label>
                <input
                  required
                  className={inputClass}
                  placeholder="e.g. Mastering Advanced Tailwind CSS"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base-content/80">
                      Category *
                    </span>
                  </label>
                  <select
                    className={selectClass}
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    {CATEGORIES.filter((c) => c !== "All").map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base-content/80">
                      Difficulty Level *
                    </span>
                  </label>
                  <select
                    className={selectClass}
                    value={formData.level}
                    onChange={(e) =>
                      setFormData({ ...formData, level: e.target.value })
                    }
                  >
                    <option>Beginner</option>
                    <option>Intermediate</option>
                    <option>Advanced</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base-content/80">
                      Price ($) *
                    </span>
                  </label>
                  <input
                    required
                    type="number"
                    placeholder="0.00"
                    className={inputClass}
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold text-base-content/80">
                      Estimated Duration *
                    </span>
                  </label>
                  <input
                    required
                    placeholder="e.g. 12h 30m"
                    className={inputClass}
                    value={formData.duration}
                    onChange={(e) =>
                      setFormData({ ...formData, duration: e.target.value })
                    }
                  />
                </div>
              </div>

              {/* IMAGE UPLOADER WITH IMGBB */}
              <div className="form-control">
                <label className="label">
                  <span className="label-text font-semibold text-base-content/80">
                    Course Thumbnail *
                  </span>
                </label>

                {imagePreview ? (
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-base-300 group">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />

                    {false ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                        <Loader2
                          className="animate-spin text-primary"
                          size={32}
                        />
                        <span className="text-sm font-bold text-primary">
                          Uploading...
                        </span>
                      </div>
                    ) : (
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="btn btn-circle btn-primary"
                        >
                          <Upload size={20} />
                        </button>
                        <button
                          type="button"
                          onClick={removeImage}
                          className="btn btn-circle btn-error"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-base-300 rounded-2xl p-12 flex flex-col items-center justify-center gap-3 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-all group"
                  >
                    <div className="w-16 h-16 rounded-full bg-base-200 flex items-center justify-center text-base-content/40 group-hover:scale-110 transition-transform">
                      <ImageIcon size={32} />
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-base-content">
                        Click to upload thumbnail
                      </p>
                      <p className="text-xs text-base-content/40 mt-1">
                        Recommended: 1280x720px (PNG, JPG)
                      </p>
                    </div>
                  </div>
                )}

                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />
              </div>
            </div>
          </div>

          {/* LEARNING POINTS */}
          <div className="bg-base-100 p-8 rounded-3xl border border-base-300 shadow-sm space-y-6">
            <div className="flex items-center gap-3 text-primary mb-2">
              <CheckCircle size={24} />
              <h2 className="text-xl font-bold text-base-content">
                What will students learn?
              </h2>
            </div>

            <div className="space-y-4">
              {learningPoints.map((point, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    className={inputClass}
                    placeholder={`Learning point ${index + 1}`}
                    value={point}
                    onChange={(e) => handlePointChange(index, e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removePoint(index)}
                    className="btn btn-ghost text-error hover:bg-error/10"
                    disabled={learningPoints.length === 1}
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              ))}
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addPoint}
                className="mt-2"
              >
                <Plus size={16} className="mr-1" /> Add more points
              </Button>
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="bg-base-100 p-8 rounded-3xl border border-base-300 shadow-sm space-y-6">
            <div className="form-control">
              <label className="label">
                <span className="label-text font-semibold text-base-content/80">
                  Detailed Course Description
                </span>
              </label>
              <textarea
                rows={6}
                className={textareaClass}
                placeholder="Provide a comprehensive overview of your course content..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="grow py-6 text-lg shadow-xl shadow-primary/20"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={22} />{" "}
                  Publishing...
                </>
              ) : (
                <>
                  <Plus size={22} className="mr-2" /> Publish Course
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => submitter("Draft")}
              className="px-10 py-6 border border-base-300"
            >
              Save Draft
            </Button>
          </div>
        </form>
      </div>
    </ProtectedRoute>
  );
}
