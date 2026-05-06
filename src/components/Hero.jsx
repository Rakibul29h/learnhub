import Link from "next/link";
import { Award, Eye, Zap } from "lucide-react";
import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative px-6 pt-20 pb-32 overflow-hidden">
      {/* BACKGROUND BLUR */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse" />

        <div className="absolute bottom-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* LEFT CONTENT */}
        <div className="flex-1 text-center lg:text-left">
          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-sm font-medium mb-6">
            <Zap size={16} />
            <span>New: Generative AI Mastery Course</span>
          </div>

          {/* HEADING */}
          <h1 className="text-5xl lg:text-7xl font-extrabold text-base-content tracking-tight mb-6 leading-[1.1]">
            Transform Your Future with{" "}
            <span className="text-primary">Expert-Led</span> Courses
          </h1>

          {/* DESCRIPTION */}
          <p className="text-lg text-base-content/70 mb-8 max-w-2xl mx-auto lg:mx-0">
            Join over 50,000+ learners worldwide and gain access to
            high-quality education from industry professionals.
            Start your journey today.
          </p>

          {/* BUTTONS */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4">
            <Link
              href="/courses"
              className="px-8 py-4 bg-primary text-primary-content rounded-xl font-bold shadow-lg hover:scale-[1.02] transition-all"
            >
              Explore Courses
            </Link>

            <button className="px-8 py-4 bg-base-100 text-base-content border border-base-300 rounded-xl font-bold hover:bg-base-200 transition-all flex items-center gap-2">
              <Eye size={20} />
              Watch Demo
            </button>
          </div>

          {/* USERS */}
          <div className="mt-10 flex items-center justify-center lg:justify-start gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full border-2 border-base-100 bg-base-300 overflow-hidden"
                >
                  <img
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                  />
                </div>
              ))}
            </div>

            <p className="text-sm text-base-content/70">
              <span className="font-bold text-base-content">
                50k+
              </span>{" "}
              students already joined
            </p>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex-1 relative">
          <div className="relative z-10 w-full max-w-md mx-auto aspect-square rounded-3xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <Image
              height={500}
              width={500}
              src="/assets/Hero.jpg"
              alt="Students"
              className="w-full h-full object-cover"
            />
          </div>

          {/* FLOATING CARD */}
          <div className="absolute -bottom-6 -left-6 z-20 bg-base-100 p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-base-300 animate-bounce">
            <div className="p-2 bg-success/10 rounded-lg text-success">
              <Award size={24} />
            </div>

            <div>
              <p className="text-xs text-base-content/50">
                Total Courses
              </p>

              <p className="text-lg font-bold text-base-content">
                1,200+
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;