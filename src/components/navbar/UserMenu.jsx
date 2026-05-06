"use client";

import React from "react";
import Link from "next/link";
import { User, Settings, LogOut, Plus } from "lucide-react";
import { useApp } from "@/context/AppContext";

const UserMenu = () => {
  const { user, handleLogout } = useApp();

  if (!user) {
    return (
      <>
        <Link href="/login" className="hidden sm:block">
          <button className="px-5 py-2 text-sm font-bold border border-base-300 rounded-xl text-base-content hover:border-primary hover:text-primary hover:bg-primary/5 hover:scale-105 transition-all duration-300">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="btn btn-primary rounded-xl px-6 font-bold shadow-md hover:shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300">
            Join Free
          </button>
        </Link>
      </>
    );
  }

  return (
    <>
      {/* ADD COURSE */}
      <Link
        href="/courses/add"
        className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 text-primary hover:bg-primary hover:text-primary-content transition-all duration-300 font-semibold"
      >
        <Plus size={18} />
        Add Course
      </Link>

      {/* USER MENU */}
      <div className="dropdown dropdown-end">
        <button className="flex items-center gap-2 p-1 pl-3 rounded-full border border-base-300 bg-base-100 hover:shadow-md transition-all">
          <span className="hidden sm:block text-sm font-semibold text-base-content">
            {user.name}
          </span>

          <div className="w-9 h-9 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold text-xs">
            {user.name.charAt(0).toUpperCase()}
          </div>
        </button>

        <ul className="dropdown-content z-[100] mt-3 w-56 rounded-2xl border border-base-300 bg-base-100 shadow-2xl p-2">
          <li>
            <Link
              href="/courses/manage"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-base-200 text-base-content"
            >
              <Settings size={17} />
              Manage Courses
            </Link>
          </li>

          <li>
            <Link
              href="/profile"
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-base-200 text-base-content"
            >
              <User size={17} />
              Profile
            </Link>
          </li>

          <div className="divider my-1" />

          <li>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-error hover:bg-error/10"
            >
              <LogOut size={17} />
              Sign Out
            </button>
          </li>
        </ul>
      </div>
    </>
  );
};

export default UserMenu;
