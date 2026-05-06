import React from "react";

const InputGroup = ({ 
  label, 
  icon: Icon, 
  id, 
  type = "text", 
  placeholder, 
  value, 
  onChange, 
  required = false, 
  disabled = false,
  className = "" 
}) => {
  const inputGroupClass = "input input-bordered flex items-center gap-3 bg-base-200 h-12 w-full focus-within:bg-base-100 focus-within:border-primary transition-all border-base-300 rounded-xl";
  const innerInputClass = "grow text-base-content outline-none focus:outline-none focus:ring-0";

  return (
    <div className={`form-control w-full ${className}`}>
      {label && (
        <label className="label pb-2" htmlFor={id}>
          <span className="label-text font-bold text-base-content/80">
            {label}
          </span>
        </label>
      )}
      <div className={inputGroupClass}>
        {Icon && <Icon className="w-5 h-5 text-base-content/40" />}
        <input
          id={id}
          required={required}
          disabled={disabled}
          type={type}
          className={innerInputClass}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
      </div>
    </div>
  );
};

export default InputGroup;
