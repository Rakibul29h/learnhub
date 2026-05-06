"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useApp } from "@/context/AppContext";

const ProtectedRoute = ({ children }) => {
  const { user, showNotification } = useApp();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) {
      showNotification("Please login to access this page.");
      // Pass the current path as a redirect parameter
      router.push(`/login?redirect=${pathname}`);
    }
  }, [user, router, showNotification, pathname]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-100">
        <span className="loading loading-spinner loading-lg text-primary"></span>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
