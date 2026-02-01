import React, { useId } from "react";

//forwardref hook to pass ref from parent to child
const Input = React.forwardRef(function Input(
  { label, type = "text", className = "", ...props },
  ref //passed from parent component
) {
  const id = useId();
  return (
    <div className="w-full">
      {label && (
        <label className="inline-block mb-1 pl-1" htmlFor={id}>
          {label}
        </label>
      )}
      <input
        type={type}
        className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full ${className}`}
        ref={ref} //passed the reference taken from user
        {...props}
        id={id}
      />
    </div>
  );
});

export default Input;
