import React from "react";
import StatItem from "./StatItem";

const Stats = () => {
  return (
    <section className="bg-primary py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12 text-center text-primary-content">
        <StatItem label="Active Students" value="50k+" />
        <StatItem label="Online Courses" value="1.2k+" />
        <StatItem label="Expert Tutors" value="150+" />
        <StatItem label="Student Satisfaction" value="4.9/5" />
      </div>
    </section>
  );
};

export default Stats;
