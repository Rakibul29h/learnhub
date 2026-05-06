"use client";

import React from "react";
import { PlayCircle, CheckCircle } from "lucide-react";
import Button from "@/components/button/Button";

const EnrollCard = ({ course }) => {
  const handleEnroll = () => {
    // In a real app, this would handle the enrollment logic
    console.log(`Enrolling in course: ${course.title}`);
    alert("Enrollment logic would go here!");
  };

  const handleAddToCart = () => {
    console.log(`Adding ${course.title} to cart`);
    alert("Added to cart!");
  };

  return (
    <div className="sticky top-28 bg-base-100 rounded-3xl border border-base-300 shadow-2xl overflow-hidden text-base-content">
      <div className="aspect-video relative group overflow-hidden">
        <img
          src={course.image}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <PlayCircle size={64} className="text-white" />
        </div>
      </div>

      <div className="p-8 space-y-6">
        <div className="flex items-end gap-3">
          <span className="text-4xl font-bold">${course.price}</span>
          {course.originalPrice > course.price && (
            <span className="text-xl text-base-content/40 line-through mb-1">
              ${course.originalPrice}
            </span>
          )}
          <span className="text-success font-bold text-sm mb-1 ml-auto">
            {Math.round(((course.originalPrice - course.price) / course.originalPrice) * 100)}% OFF
          </span>
        </div>

        <div className="space-y-3">
          <Button className="w-full h-14 text-lg" onClick={handleEnroll}>Enroll Now</Button>
          <Button variant="outline" className="w-full h-14 text-lg" onClick={handleAddToCart}>Add to Cart</Button>
        </div>

        <p className="text-center text-xs text-base-content/50">
          30-Day Money-Back Guarantee
        </p>

        <div className="pt-4 border-t border-base-200">
          <p className="font-bold text-sm mb-4">This course includes:</p>
          <ul className="space-y-3">
            {[
              "Full lifetime access",
              "Access on mobile and TV",
              "Certificate of completion",
              "Downloadable resources",
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-base-content/70">
                <CheckCircle size={16} className="text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default EnrollCard;
