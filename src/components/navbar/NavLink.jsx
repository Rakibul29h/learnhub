"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NavLink = ({ href, children, exact = false, activeCondition = null }) => {
  const pathname = usePathname();
  
  // Custom active logic or default behavior
  const active = activeCondition !== null 
    ? activeCondition 
    : (exact ? pathname === href : pathname.startsWith(href) && (href !== "/" || pathname === "/"));

  return (
    <Link
      href={href}
      className={`text-sm font-bold transition-all duration-300 ${
        active
          ? "text-primary"
          : "text-base-content/70 hover:text-base-content"
      }`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
