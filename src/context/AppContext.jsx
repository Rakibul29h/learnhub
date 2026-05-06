"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

import { CATEGORIES, INITIAL_COURSES } from "@/data/courses";
import { getCourses } from "@/actions/server/courses";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const { user, logout } = useAuth();
  const [courses, setCourses] = useState([]);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
  const loadCourses = async () => {
    const data = await getCourses();
    setCourses(data);
  };

  loadCourses();
}, []);




  const handleDeleteCourse = (id) => {
    setCourses(courses.filter((c) => c.id !== id));
    showNotification("Course deleted successfully.");
  };

  const handleLogout = async () => {
    try {
      await logout();
       document.cookie = "userEmail=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
      showNotification("Signed out successfully.");
    } catch (error) {
      showNotification("Error signing out.");
    }
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <AppContext.Provider
      value={{
        courses,
        user: user ? { ...user, name: user.displayName || user.email.split("@")[0] } : null,
        notification,
        handleDeleteCourse,
        handleLogout,
        showNotification,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};


export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
