"use client";

import React, { useState, useEffect } from "react";

const NavbarContainer = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? "bg-base-100/20 backdrop-blur-xl border-base-300 py-3 shadow-sm"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      {children}
    </nav>
  );
};

export default NavbarContainer;
