"use client";

import React from "react";
import { Camera, Edit3, Settings } from "lucide-react";
import Button from "@/components/button/Button";

const ProfileHeader = ({ user }) => {
  return (
    <div className="bg-base-100 rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-xl border border-base-300">
      {/* Cover Image */}
      <div className="h-32 md:h-48 bg-gradient-to-r from-primary to-secondary relative">
        <button className="absolute bottom-4 right-4 p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white/30 transition-all border border-white/30">
          <Camera size={18} />
        </button>
      </div>

      {/* Profile Info */}
      <div className="px-6 md:px-8 pb-8 md:pb-10 relative">
        <div className="flex flex-col md:flex-row items-center md:items-end gap-4 md:gap-6 -mt-12 md:-mt-20">
          <div className="relative group">
            <div className="w-24 h-24 md:w-40 md:h-40 rounded-full border-4 md:border-8 border-base-100 bg-primary flex items-center justify-center text-primary-content text-3xl md:text-6xl font-black shadow-2xl">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <button className="absolute bottom-1 right-1 md:bottom-2 md:right-2 p-1.5 md:p-2 bg-base-100 rounded-full text-primary shadow-lg border border-base-300 hover:scale-110 transition-transform">
              <Camera size={14} className="md:w-4 md:h-4" />
            </button>
          </div>

          <div className="flex-grow pt-2 md:pt-0 text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row items-center md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-base-content tracking-tight">
                  {user.name}
                </h1>
                <p className="text-base-content/60 font-medium text-sm md:text-base">
                  {user.email}
                </p>
              </div>
              <div className="flex gap-2 md:gap-3 w-full md:w-auto">
                <Button variant="outline" size="sm" className="rounded-xl flex-1 md:flex-none">
                  <Edit3 size={16} className="mr-2" />
                  Edit
                </Button>
                <Button size="sm" className="rounded-xl shadow-lg shadow-primary/20 flex-1 md:flex-none">
                  <Settings size={16} className="mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;
