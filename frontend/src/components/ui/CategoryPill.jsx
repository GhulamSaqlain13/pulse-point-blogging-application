import React from "react";

const categories = [
  { name: "All", icon: "☰", count: null },
  { name: "Lifestyle", icon: "☀", count: 24 },
  { name: "Technology", icon: "⚙", count: 18 },
  { name: "Travel", icon: "✈", count: 32 },
  { name: "Business", icon: "◈", count: 15 },
  { name: "Economy", icon: "$", count: 12 },
  { name: "Sports", icon: "⚽", count: 21 },
];

const CategoryPill = ({
  name,
  icon,
  count,
  active = false,
  onClick,
  showCount = true,
}) => {
  return (
    <button
      className={`cat-pill ${active ? "active" : ""}`}
      onClick={() => onClick && onClick(name)}
    >
      {icon && <span className="ic">{icon}</span>}
      {name}
      {showCount && count !== null && <small>{count}</small>}
    </button>
  );
};

export { CategoryPill, categories };
export default CategoryPill;
