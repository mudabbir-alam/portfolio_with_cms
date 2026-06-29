import React from "react";

function Button({
  label,
  href = "",
  className,
  type = "",
  onClick,
  isDisabled = false,
  target=""
}) {
  if (href) {
    return (
      <a href={href} target={target} className={`${className} font-medium text-center`}>
        {label}
      </a>
    );
  }

  return (
    <button
      disabled={isDisabled}
      onClick={onClick}
      type={type}
      className={`${className} font-medium text-center cursor-pointer`}
    >
      {label}
    </button>
  );
}

export default Button;
