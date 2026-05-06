import React from "react";
import Link from "next/link";
import { Star, Clock, Heart, Edit3, Trash2 } from "lucide-react";
import Badge from "./Badge";
import InstructorBadge from "./InstructorBadge";
import Image from "next/image";

const CourseCard = ({ course, onAction, viewType = "grid" }) => {
  // Theme-aware shadow style
  const shadowStyle = {
    "--tw-shadow-color": "hsl(var(--shadow-color) / 0.08)",
    "--tw-shadow": "0 20px 25px -5px var(--tw-shadow-color), 0 8px 10px -6px var(--tw-shadow-color)"
  };


  return (
    <div 
      className="group bg-base-100 border border-base-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full shadow-lg"
      style={shadowStyle}
    >
    <div className="relative aspect-[16/10] overflow-hidden group rounded-2xl">

  {/* Image */}
  <Image
    src={course.image}
    alt={course.title}
    fill
    className="object-cover transition-transform duration-700 group-hover:scale-110"
    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
  />

  {/* Top Left Badges */}
  <div className="absolute top-4 left-4 flex gap-2 z-10">
    <Badge variant="primary" className="shadow-lg">
      {course.category}
    </Badge>

    {course.price === 0 && (
      <Badge variant="success" className="shadow-lg">
        Free
      </Badge>
    )}
  </div>

  {/* Wishlist Button */}
  <button className="absolute top-4 right-4 z-10 p-2.5 bg-base-100/80 backdrop-blur-md rounded-full text-base-content/40 hover:text-error hover:scale-110 transition-all shadow-md">
    <Heart size={18} />
  </button>

  {/* Optional overlay (nice effect) */}
  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

</div>
      <div className="p-6 flex flex-col grow">
        <InstructorBadge name={course.instructor} size="sm" className="mb-4" />
        <Link href={`/courses/${course.id}`}>
          <h3 className="text-lg font-extrabold text-base-content mb-3 line-clamp-2 min-h-[3.5rem] group-hover:text-primary transition-colors cursor-pointer leading-snug">
            {course.title}
          </h3>
        </Link>
        <div className="flex items-center gap-5 mb-5 text-sm text-base-content/50 font-medium">
          <div className="flex items-center gap-1.5">
            <Star size={16} className="text-warning" fill="currentColor" />
            <span className="font-bold text-base-content/90">
              {course.rating}
            </span>
            <span className="text-xs">({(course.reviews / 1000).toFixed(1)}k)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={16} className="text-primary/60" />
            <span>{course.duration}</span>
          </div>
        </div>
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
          <Link
            href={`/courses/${course._id}`}
            className="btn btn-primary btn-sm rounded-xl px-5 font-bold shadow-md hover:shadow-primary/20 transition-all"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
