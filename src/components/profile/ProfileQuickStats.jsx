"use client";

import React from "react";
import { BookOpen, Award, Settings } from "lucide-react";

const ProfileQuickStats = () => {
  const stats = [
    { icon: <BookOpen />, label: "Enrolled", value: "12", color: "text-primary" },
    { icon: <Award />, label: "Certificates", value: "4", color: "text-success" },
    { icon: <Settings />, label: "Points", value: "2.4k", color: "text-secondary" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((s, i) => (
        <div
          key={i}
          className="bg-base-100 p-6 rounded-[1.5rem] md:rounded-[2rem] border border-base-300 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow group"
        >
          <div className={`w-12 h-12 rounded-2xl bg-base-200 flex items-center justify-center ${s.color} group-hover:scale-110 transition-transform shrink-0`}>
            {s.icon}
          </div>
          <div>
            <p className="text-sm font-bold text-base-content/50">{s.label}</p>
            <p className="text-xl font-black text-base-content">{s.value}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProfileQuickStats;
