import React from "react";

const Avatar = ({ src, alt = "Avatar", size = "default", className = "" }) => {
  const sizeClass = size === "lg" ? "lg" : size === "xl" ? "xl" : "";
  const classes = ["avatar", sizeClass, className].filter(Boolean).join(" ");

  return <img src={src} alt={alt} className={classes} />;
};

export default Avatar;
