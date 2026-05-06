import React from "react";

const SectionHeader = ({ title, subtitle, align = "left", className = "" }) => {
  const alignmentClass = align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";
  
  return (
    <div className={`${alignmentClass} mb-12 ${className}`}>
      <h2 className="text-3xl font-bold text-base-content mb-4 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base-content/70 max-w-2xl mx-auto lg:mx-0">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
