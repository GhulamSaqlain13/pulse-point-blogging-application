import React from "react";

const Chip = ({ children, onImage = false, className = "" }) => {
  const classes = ["chip", onImage && "on-img", className]
    .filter(Boolean)
    .join(" ");

  return <span className={classes}>{children}</span>;
};

export default Chip;
