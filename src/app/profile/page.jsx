"use client";

import React from "react";
import {
  User,
  Mail,
  Calendar,
  LogOut,
  BookOpen,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button from "@/components/button/Button";
import Image from "next/image";

export default function ProfilePage() {
  const { user, handleLogout } = useApp();

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-base-200 to-base-300 px-6 py-16">
        
        {/* Card */}
        <div className="relative w-full max-w-md bg-base-100 rounded-3xl shadow-2xl border border-base-300 overflow-hidden">

          {/* Top Gradient Banner */}
          <div className="h-32 bg-gradient-to-r from-primary to-secondary"></div>

          <div className="px-8 pb-8 -mt-16 text-center">

            {/* Avatar */}
            <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-base-100 shadow-xl relative">
              {user?.photoURL ? (
                <Image
                  src={user.photoURL}
                  alt="profile"
                  fill
                  className="object-cover"
                  sizes="112px"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-primary text-primary-content text-4xl font-bold">
                  {user?.name?.charAt(0)}
                </div>
              )}
            </div>

            {/* Name + Email */}
            <div className="mt-4">
              <h1 className="text-2xl font-extrabold text-base-content">
                {user?.name}
              </h1>
              <p className="text-sm text-base-content/60">
                {user?.email}
              </p>
            </div>

            {/* Stats */}
         

            {/* Info Section */}
            <div className="mt-8 space-y-4 text-left border-t border-base-200 pt-6">

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-base-content/60">
                  <User size={16} />
                  <span>Role</span>
                </div>
                <span className="font-semibold">Instructor</span>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-base-content/60">
                  <Mail size={16} />
                  <span>Status</span>
                </div>
                <span className="badge badge-success badge-sm font-bold">
                  Active
                </span>
              </div>


            </div>

            {/* Actions */}
            <div className="mt-8 space-y-3">

              <Button
                variant="ghost"
                onClick={handleLogout}
                className="w-full rounded-xl text-error hover:bg-error/10"
              >
                <LogOut size={18} className="mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}