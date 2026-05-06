import React from "react";

const Button = ({
  children,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  ...props
}) => {
  const variants = {
    primary: "btn-primary text-primary-content",
    secondary: "btn-secondary text-secondary-content",
    accent: "btn-accent text-accent-content",
    ghost: "btn-ghost",
    outline: "btn-outline",
    error: "btn-error",
    success: "btn-success",
    warning: "btn-warning",
    info: "btn-info",
    link: "btn-link",
  };

  const sizes = {
    xs: "btn-xs",
    sm: "btn-sm",
    md: "", // Default
    lg: "btn-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn rounded-xl transition-all duration-300 font-bold ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
