import React from "react";
import { Link } from "react-router-dom";
import { getCategoryIcon } from "./Icons";

const categories = [
  { name: "All", count: null },
  { name: "Lifestyle", count: 24 },
  { name: "Technology", count: 18 },
  { name: "Travel", count: 32 },
  { name: "Business", count: 15 },
  { name: "Economy", count: 12 },
  { name: "Sports", count: 21 },
];

const CategoryPill = ({
  name,
  count,
  active = false,
  onClick,
  showCount = true,
  linkTo, // Optional: if provided, renders as Link
}) => {
  const content = (
    <>
      <span className="ic">{getCategoryIcon(name, 14)}</span>
      {name}
      {showCount && count != null && <small>{count}</small>}
    </>
  );

  // If linkTo is provided, render as Link
  if (linkTo) {
    return (
      <Link to={linkTo} className={`cat-pill ${active ? "active" : ""}`}>
        {content}
      </Link>
    );
  }

  // Otherwise render as button
  return (
    <button
      className={`cat-pill ${active ? "active" : ""}`}
      onClick={() => onClick && onClick(name)}
    >
      {content}
    </button>
  );
};

export { CategoryPill, categories };
export default CategoryPill;
