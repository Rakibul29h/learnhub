"use client";

import React from "react";
import { PlayCircle, CheckCircle } from "lucide-react";
import Button from "@/components/button/Button";
import Image from "next/image";

const EnrollCard = ({ course }) => {
  const handleEnroll = () => {
    // In a real app, this would handle the enrollment logic
    console.log(`Enrolling in course: ${course.title}`);
    alert("Enrollment logic would go here!");
  };

  console.log(course.image)

  const handleAddToCart = () => {
    console.log(`Adding ${course.title} to cart`);
    alert("Added to cart!");
  };

  return (
    <div className="sticky top-28 bg-base-100 rounded-3xl border border-base-300 shadow-2xl overflow-hidden text-base-content">
<div className="relative group overflow-hidden rounded-xl aspect-video">
  <Image
    src={course.image}
    alt={course.title}
    fill
    className="object-cover transition-transform duration-500 group-hover:scale-105"
    sizes="(max-width: 768px) 100vw, 400px"
    priority={false}
  />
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
           25% OFF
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
