import React from "react";
import { Quote, Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Jenkins",
      role: "Software Engineer",
      img: "11",
      quote:
        "LearnHub completely transformed my career path. The instructors are world-class and the material is highly practical.",
    },
    {
      name: "Michael Chen",
      role: "Product Designer",
      img: "15",
      quote:
        "The UI/UX courses here are unparalleled. I landed my dream job just 3 months after completing the certification.",
    },
    {
      name: "Emma Watson",
      role: "Data Analyst",
      img: "20",
      quote:
        "I loved the flexible learning approach. The bite-sized video lessons made it easy to learn while working full-time.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 pt-32">
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-base-content mb-4">
          What Our Students Say
        </h2>
        <p className="text-base-content/70">
          Hear from thousands of successful learners worldwide.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((test, i) => (
          <div
            key={i}
            className="p-8 bg-base-200 rounded-3xl border border-base-300 relative"
          >
            <Quote
              className="absolute top-6 right-6 text-base-300"
              size={40}
            />

            <div className="flex gap-1 text-warning mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star key={star} size={18} fill="currentColor" />
              ))}
            </div>

            <p className="text-base-content/80 mb-8 relative z-10 leading-relaxed">
              "{test.quote}"
            </p>

            <div className="flex items-center gap-4">
              <img
                src={`https://i.pravatar.cc/100?img=${test.img}`}
                alt={test.name}
                className="w-12 h-12 rounded-full"
              />

              <div>
                <p className="font-bold text-base-content">{test.name}</p>
                <p className="text-sm text-base-content/60">{test.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
