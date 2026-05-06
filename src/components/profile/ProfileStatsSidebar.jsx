"use client";

import React from "react";
import { Mail, Calendar, User } from "lucide-react";

const ProfileStatsSidebar = ({ user }) => {
  return (
    <div className="space-y-6">
      {/* Personal Info */}
      <div className="bg-base-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-base-300 shadow-sm">
        <h3 className="text-lg font-bold mb-6 text-base-content">Personal Info</h3>
        <div className="space-y-4">
          <InfoRow icon={<Mail size={18} />} label="Email" value={user.email} />
          <InfoRow icon={<Calendar size={18} />} label="Joined" value="May 2024" />
          <InfoRow icon={<User size={18} />} label="Role" value="Instructor" />
        </div>
      </div>

      {/* Learning Progress */}
      <div className="bg-base-100 p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] border border-base-300 shadow-sm">
        <h3 className="text-lg font-bold mb-6 text-base-content">Learning Progress</h3>
        <div className="space-y-6">
          <StatProgress label="Development" value={85} color="bg-primary" />
          <StatProgress label="Design" value={40} color="bg-secondary" />
          <StatProgress label="Marketing" value={65} color="bg-accent" />
        </div>
      </div>
    </div>
  );
};

const InfoRow = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="text-primary/60 shrink-0">{icon}</div>
    <div className="min-w-0">
      <p className="text-[10px] uppercase tracking-wider font-bold text-base-content/40">{label}</p>
      <p className="text-sm font-bold text-base-content/80 truncate">{value}</p>
    </div>
  </div>
);

const StatProgress = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-end">
      <span className="text-xs font-bold text-base-content/60 uppercase">{label}</span>
      <span className="text-xs font-black text-base-content/80">{value}%</span>
    </div>
    <div className="h-2 w-full bg-base-200 rounded-full overflow-hidden">
      <div
        className={`h-full ${color} rounded-full transition-all duration-1000`}
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
);

export default ProfileStatsSidebar;
