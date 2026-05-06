import React from "react";
import Link from "next/link";

const CTA = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 pt-32">
      <div className="bg-neutral rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-success/20 rounded-full blur-3xl" />

        <div className="relative z-10 max-w-3xl mx-auto">
          <h2 className="text-4xl lg:text-5xl font-extrabold text-neutral-content mb-6">
            Ready to start learning?
          </h2>

          <p className="text-xl text-neutral-content/70 mb-10">
            Join thousands of learners today and take your skills to the next
            level. Get your first course completely free!
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/courses"
              className="px-8 py-4 bg-primary text-primary-content rounded-xl font-bold shadow-lg hover:opacity-90 transition-all"
            >
              Get Started Now
            </Link>

            <Link
              href="/about"
              className="px-8 py-4 bg-white/10 text-neutral-content hover:bg-white/20 rounded-xl font-bold backdrop-blur-sm transition-all"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
