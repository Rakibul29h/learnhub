import React from "react";

const Badge = ({ children, variant = "primary" }) => {
  const styles = {
    primary: "bg-primary/10 text-primary",
    success: "bg-success/10 text-success",
    warning: "bg-warning/10 text-warning",
    neutral: "bg-base-300 text-base-content/70",
  };
  return (
    <span
      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${styles[variant]}`}
    >
      {children}
    </span>
  );
};

export default Badge;
