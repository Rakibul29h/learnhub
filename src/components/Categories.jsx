import React from "react";
import Link from "next/link";
import { Code, PenTool, Database, LineChart, Briefcase } from "lucide-react";
import SectionHeader from "./SectionHeader";

const Categories = () => {
  const categories = [
    {
      icon: <Code size={24} />,
      name: "Development",
      count: "320 Courses",
      color: "bg-info/10 text-info border-info/20 hover:border-info/50",
    },
    {
      icon: <PenTool size={24} />,
      name: "Design",
      count: "210 Courses",
      color:
        "bg-secondary/10 text-secondary border-secondary/20 hover:border-secondary/50",
    },
    {
      icon: <Database size={24} />,
      name: "Data Science",
      count: "150 Courses",
      color:
        "bg-success/10 text-success border-success/20 hover:border-success/50",
    },
    {
      icon: <LineChart size={24} />,
      name: "Marketing",
      count: "180 Courses",
      color:
        "bg-warning/10 text-warning border-warning/20 hover:border-warning/50",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 pt-32">
      <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
        <SectionHeader 
          title="Explore Top Categories" 
          subtitle="Find the perfect course in your preferred field."
          className="mb-0"
        />

        <Link
          href="/courses"
          className="text-primary font-bold hover:opacity-80 hidden sm:block mb-1"
        >
          View All Categories →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat, i) => (
          <Link
            href={`/courses?category=${cat.name}`}
            key={i}
            className={`p-6 rounded-3xl border transition-all hover:shadow-lg hover:-translate-y-1 ${cat.color}`}
          >
            <div className="w-14 h-14 bg-base-100 rounded-2xl flex items-center justify-center shadow-sm mb-6">
              {cat.icon}
            </div>
            <h3 className="font-bold text-base-content mb-1">{cat.name}</h3>
            <p className="text-sm opacity-80">{cat.count}</p>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Categories;
