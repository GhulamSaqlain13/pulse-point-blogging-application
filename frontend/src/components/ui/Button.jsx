import React from "react";

const Button = ({
  children,
  variant = "default", // default, primary, accent, ghost
  icon = false,
  className = "",
  onClick,
  type = "button",
  disabled = false,
  ...props
}) => {
  const classes = [
    "btn",
    variant !== "default" && variant,
    icon && "icon",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
