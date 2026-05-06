import React from "react";
import Hero from "@/components/Hero";
import PopularCourses from "@/components/PopularCourses";
import Features from "@/components/Features";
import Stats from "@/components/Stats";
import Categories from "@/components/Categories";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function LandingPage() {
  return (
    <div className="space-y-20 pb-20">
      <Hero />
      <PopularCourses />
      <Features />
      <Stats />
      <Categories />
      <Testimonials />
      <CTA />
    </div>
  );
}