"use client";

import React from "react";
import { useApp } from "@/context/AppContext";
import { CheckCircle2, X } from "lucide-react";

const Toast = () => {
  const { notification, showNotification } = useApp();

  if (!notification) return null;

  return (
    <div className="fixed top-24 right-6 z-[100] bg-base-100 border border-base-300 p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-in slide-in-from-right">
      <div className="w-8 h-8 bg-success/10 text-success rounded-full flex items-center justify-center">
        <CheckCircle2 size={18} />
      </div>
      <p className="font-semibold text-base-content/90 pr-4">{notification}</p>
      <button
        onClick={() => showNotification("")}
        className="text-base-content/40 hover:text-base-content"
      >
        <X size={16} />
      </button>
    </div>
  );
};

export default Toast;
