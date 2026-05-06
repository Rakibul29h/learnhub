"use client";

import { useTheme } from "@/Provider/ThemeProvider";
import { Moon, Sun } from "lucide-react";


export default function ThemeToggle() {
  const { theme, changeTheme } = useTheme();

  const isDark = theme === "dark";

  return (
    <button
      className="btn btn-circle btn-primary transition-all duration-300"
      onClick={() =>
        changeTheme(isDark ? "light" : "dark")
      }
    >
      {isDark ? (
        <Sun className="w-5 h-5" />
      ) : (
        <Moon className="w-5 h-5" />
      )}
    </button>
  );
}