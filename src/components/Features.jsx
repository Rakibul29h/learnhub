import React from "react";
import { Users, ShieldCheck, Zap, Settings } from "lucide-react";
import SectionHeader from "./SectionHeader";

const Features = () => {
  const features = [
    {
      icon: <Users />,
      title: "Expert Instructors",
      desc: "Learn from industry veterans and recognized professionals.",
    },
    {
      icon: <ShieldCheck />,
      title: "Certified Learning",
      desc: "Earn recognized certificates to boost your career prospects.",
    },
    {
      icon: <Zap />,
      title: "Lifetime Access",
      desc: "Buy once, learn forever. Your courses never expire.",
    },
    {
      icon: <Settings />,
      title: "Flexible Learning",
      desc: "Study at your own pace from any device, anywhere.",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6">
      <SectionHeader 
        title="Why choose LearnHub?" 
        subtitle="Industry leading features designed for your success."
        align="center"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {features.map((f, i) => (
          <div
            key={i}
            className="p-8 bg-base-100 border border-base-300 rounded-3xl hover:border-primary/30 hover:shadow-xl transition-all group"
          >
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform">
              {f.icon}
            </div>
            <h3 className="text-xl font-bold text-base-content mb-3">
              {f.title}
            </h3>
            <p className="text-base-content/70 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
