"use client";

import React from "react";
import { User, Mail, Calendar, LogOut } from "lucide-react";
import { useApp } from "@/context/AppContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button from "@/components/button/Button";

export default function ProfilePage() {
  const { user, handleLogout } = useApp();

  // Do not return null here, let ProtectedRoute handle the logic
  return (
    <ProtectedRoute>
      <div className="min-h-[80vh] flex items-center justify-center bg-base-200/50 py-12 px-6 pt-24">
        <div className="card w-full max-w-md bg-base-100 shadow-xl border border-base-300 rounded-3xl overflow-hidden">
          <div className="card-body p-8 items-center text-center">
            {/* Simple Avatar - only show if user exists (ProtectedRoute ensures this) */}
            {user && (
              <>
                <div className="w-24 h-24 rounded-full bg-primary text-primary-content flex items-center justify-center text-4xl font-black mb-6 shadow-lg">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                {/* Basic Info */}
                <div className="space-y-1 mb-8">
                  <h1 className="text-2xl font-bold text-base-content">{user.name}</h1>
                  <p className="text-base-content/60 text-sm">{user.email}</p>
                </div>

                {/* Details List */}
                <div className="w-full space-y-4 pt-6 border-t border-base-200">
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-base-content/60">
                      <User size={16} />
                      <span>Role</span>
                    </div>
                    <span className="font-bold text-base-content">Instructor</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-base-content/60">
                      <Mail size={16} />
                      <span>Status</span>
                    </div>
                    <span className="badge badge-success badge-sm font-bold">Active</span>
                  </div>

                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2 text-base-content/60">
                      <Calendar size={16} />
                      <span>Joined</span>
                    </div>
                    <span className="font-bold text-base-content">May 2024</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="w-full grid grid-cols-1 gap-3 mt-10">
                  <Button variant="primary" className="w-full rounded-xl">
                    Edit Profile
                  </Button>
                  <Button 
                    variant="ghost" 
                    onClick={handleLogout}
                    className="w-full rounded-xl text-error hover:bg-error/10"
                  >
                    <LogOut size={18} className="mr-2" />
                    Sign Out
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
