import React from "react";
import Link from "next/link";
import { Star, Clock, Heart, Edit3, Trash2 } from "lucide-react";
import Badge from "./Badge";
import InstructorBadge from "./InstructorBadge";

const IcourseCard = ({ course, onAction, viewType = "grid" }) => {
  // Theme-aware shadow style
  const shadowStyle = {
    "--tw-shadow-color": "hsl(var(--shadow-color) / 0.08)",
    "--tw-shadow": "0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color)"
  };

  if (viewType === "list") {
    return (
      <div 
        className="bg-base-100 border border-base-300 rounded-xl p-4 flex items-center gap-4 hover:shadow-lg hover:border-primary/30 transition-all group"
        style={shadowStyle}
      >
        <img
          src={course.image}
          alt={course.title}
          className="w-24 h-16 rounded-lg object-cover flex-shrink-0"
        />
        <div className="grow">
          <div className="flex items-center gap-2 mb-1">
            <Badge
              variant={course.status === "Published" ? "success" : "warning"}
            >
              {course.status}
            </Badge>
            <span className="text-xs text-white/60 bg-black/50 font-medium tracking-wide">
              {course.category}
            </span>
          </div>
          <Link href={`/courses/${course.id}`}>
            <h3 className="font-bold text-base-content group-hover:text-primary transition-colors cursor-pointer line-clamp-1">
              {course.title}
            </h3>
          </Link>
        </div>
        <div className="hidden md:flex flex-col items-end gap-1 px-4 border-r border-base-300">
          <span className="text-sm font-semibold text-base-content/80">
            {course.students.toLocaleString()} students
          </span>
          <div className="flex items-center gap-1 text-warning">
            <Star size={14} fill="currentColor" />
            <span className="text-sm font-bold">{course.rating}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
          onClick={() => onAction?.("update", course)}
          className="p-2 text-base-content/40 hover:text-primary hover:bg-primary/10 rounded-lg transition-colors">
            <Edit3 size={18} />
          </button>
          <button
            onClick={() => onAction && onAction("delete", course)}
            className="p-2 text-base-content/40 hover:text-error hover:bg-error/10 rounded-lg transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>
    );
  }

  return (
   <div
      className="group bg-base-100 border border-base-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full shadow-lg"
      style={shadowStyle}
    >
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />

        <div className="absolute top-4 left-4 flex gap-2">
          <Badge variant="primary" className="shadow-lg">
            {course.category}
          </Badge>
          {course.price === 0 && (
            <Badge variant="success" className="shadow-lg">
              Free
            </Badge>
          )}
        </div>

        <button className="absolute top-4 right-4 p-2.5 bg-base-100/80 backdrop-blur-md rounded-full text-base-content/40 hover:text-error hover:scale-110 transition-all shadow-md">
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col grow">
        <InstructorBadge
          name={course.instructor}
          size="sm"
          className="mb-4"
        />

        <Link href={`/courses/${course.id}`}>
          <h3 className="text-lg font-extrabold text-base-content mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors cursor-pointer leading-snug">
            {course.title}
          </h3>
        </Link>

        {/* Rating + Duration */}
        <div className="flex items-center gap-5 mb-5 text-sm text-base-content/50 font-medium">
          <div className="flex items-center gap-1.5">
            <Star size={16} className="text-warning" fill="currentColor" />
            <span className="font-bold text-base-content/90">
              {course.rating}
            </span>
            <span className="text-xs">
              ({(course.reviews / 1000).toFixed(1)}k)
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-primary/60" />
            <span>{course.duration}</span>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto flex items-center justify-between pt-5 border-t border-base-200/60">
          <div className="flex flex-col">
            <span className="text-2xl font-black text-base-content tracking-tight">
              ${course.price}
            </span>
            {course.originalPrice > course.price && (
              <span className="text-xs text-base-content/40 line-through font-medium">
                ${course.originalPrice}
              </span>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <button
              onClick={() => onAction?.("update", course)}
              className="btn btn-sm btn-outline btn-primary rounded-xl px-4 font-bold flex items-center gap-1"
            >
              <Edit3 size={16} />
              Update
            </button>

            <button
              onClick={() => onAction && onAction("delete", course)}
              className="btn btn-sm btn-outline btn-error rounded-xl px-4 font-bold flex items-center gap-1"
            >
              <Trash2 size={16} />
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IcourseCard;
