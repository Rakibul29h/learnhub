import React from "react";

const StatItem = ({ label, value, icon: Icon, variant = "vertical", className = "" }) => {
  if (variant === "horizontal") {
    return (
      <div className={`flex items-center gap-3 ${className}`}>
        {Icon && <div className="p-2 bg-primary/10 rounded-lg text-primary">{Icon}</div>}
        <div>
          <p className="text-[10px] text-base-content/50 uppercase tracking-wider font-bold">{label}</p>
          <p className="text-lg font-bold text-base-content">{value}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {Icon && <div className="mb-4 text-primary">{Icon}</div>}
      <p className="text-4xl font-extrabold mb-2 tracking-tight">{value}</p>
      <p className="text-sm opacity-80 font-medium">{label}</p>
    </div>
  );
};

export default StatItem;
