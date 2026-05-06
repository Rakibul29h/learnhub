import React from "react";
import Link from "next/link";
import { BookOpen, Menu } from "lucide-react";
import ThemeToggle from "./button/ThemeToggle";
import NavbarContainer from "./navbar/NavbarContainer";
import NavLink from "./navbar/NavLink";
import UserMenu from "./navbar/UserMenu";

const Navbar = () => {
  return (
    <NavbarContainer>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* LEFT */}
        <div className="flex items-center gap-8">
          {/* LOGO */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-primary text-primary-content flex items-center justify-center shadow-lg transition-transform duration-300 group-hover:rotate-12">
              <BookOpen size={22} />
            </div>

            <span className="text-xl font-extrabold tracking-tight text-base-content">
              LearnHub
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink href="/" exact={true}>
              Home
            </NavLink>

            <NavLink href="/courses">
              Courses
            </NavLink>

            <NavLink href="/about">
              About
            </NavLink>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3">
          {/* Theme Toggle (Always visible on the right) */}
          <div className="mr-2">
            <ThemeToggle />
          </div>

          <UserMenu />

          {/* MOBILE MENU */}
          <button className="md:hidden p-2 rounded-xl text-base-content hover:bg-base-200 transition-colors">
            <Menu size={24} />
          </button>
        </div>
      </div>
    </NavbarContainer>
  );
};

export default Navbar;