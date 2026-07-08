 import React from "react";

const Input = ({
  id,
  name,
  type = "text",
  value,
  className = "",
  disabled = false,
  placeholder,
  onChange,
}) => {
  return (
    <input
      id={id}
      type={type}
      name={name}
      value={value}
      disabled={disabled}
      placeholder={placeholder}
      onChange={onChange}
      className={`
        block
        w-full
        mt-2
        px-4
        py-3
        rounded-xl
        border
        border-gray-300
        bg-white
        text-gray-700
        shadow-sm
        outline-none
        transition-all
        duration-300
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}
        ${className}
      `}
    />
  );
};

export default Input;

/* ========================================= */

export const Textarea = ({
  id,
  name,
  value,
  className = "",
  placeholder,
  onChange,
}) => {
  return (
    <textarea
      id={id}
      name={name}
      value={value}
      placeholder={placeholder}
      onChange={onChange}
      className={`
        block
        w-full
        h-40
        mt-2
        px-4
        py-3
        rounded-xl
        border
        border-gray-300
        bg-white
        text-gray-700
        shadow-sm
        outline-none
        resize-none
        transition-all
        duration-300
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        ${className}
      `}
    />
  );
};

/* ========================================= */

export const Select = ({
  id,
  name,
  value,
  onChange,
  options,
  className = "",
}) => {
  return (
    <select
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className={`
        block
        w-full
        mt-2
        px-4
        py-3
        rounded-xl
        border
        border-gray-300
        bg-white
        text-gray-700
        shadow-sm
        outline-none
        transition-all
        duration-300
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        ${className}
      `}
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
};

/* ========================================= */

export const DateInput = ({
  id,
  name,
  value,
  onChange,
  className = "",
}) => {
  return (
    <input
      type="date"
      id={id}
      name={name}
      value={value}
      onChange={onChange}
      className={`
        block
        w-full
        mt-2
        px-4
        py-3
        rounded-xl
        border
        border-gray-300
        bg-white
        text-gray-700
        shadow-sm
        outline-none
        transition-all
        duration-300
        focus:border-blue-500
        focus:ring-4
        focus:ring-blue-200
        ${className}
      `}
    />
  );
};