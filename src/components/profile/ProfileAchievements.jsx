"use client";

import React from "react";
import { Award } from "lucide-react";

const ProfileAchievements = () => {
  const achievements = [
    "Completed Advanced React Masterclass",
    "Earned 5-star rating on latest course",
    "Published new Design Principles course",
    "Reached 10,000 active students",
  ];

  return (
    <div className="bg-base-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-base-300 shadow-sm">
      <h3 className="text-xl font-bold mb-6 text-base-content">Recent Achievements</h3>
      <div className="space-y-4 md:space-y-6">
        {achievements.map((achievement, i) => (
          <div key={i} className="flex items-center gap-4 group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-success/10 text-success flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Award size={20} />
            </div>
            <span className="text-sm md:text-base text-base-content/80 font-medium group-hover:text-primary transition-colors line-clamp-1 md:line-clamp-none">
              {achievement}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProfileAchievements;
