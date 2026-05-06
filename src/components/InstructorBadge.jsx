import React from "react";

const InstructorBadge = ({ name, size = "md", showLabel = true, className = "" }) => {
  const avatarSizes = {
    sm: "w-7 h-7 text-[10px]",
    md: "w-9 h-9 text-xs",
    lg: "w-12 h-12 text-lg",
  };

  const textSizes = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-lg",
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`${avatarSizes[size]} rounded-full bg-primary/10 flex items-center justify-center font-black text-primary border border-primary/20 shrink-0`}>
        {/* {name.charAt(0).toUpperCase()} */}
      </div>
      
      {showLabel && (
        <div className="flex flex-col">
          {size === "lg" && <p className="text-[10px] text-base-content/50 uppercase tracking-wider font-bold">Created by</p>}
          <span className={`${textSizes[size]} font-bold text-base-content tracking-tight`}>
            {name}
          </span>
        </div>
      )}
    </div>
  );
};

export default InstructorBadge;
