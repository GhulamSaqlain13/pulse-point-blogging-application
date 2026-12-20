import React from "react";
import { Link } from "react-router-dom";

const SideCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog._id}`} className="side-card">
      <img
        src={blog.mainImage?.url || "/placeholder.jpg"}
        alt={blog.title}
      />
      <div>
        <span className="eyebrow">{blog.category}</span>
        <h3>{blog.title}</h3>
        <div className="meta">
          <span>{blog.authorName || blog.createdBy?.name}</span>
        </div>
      </div>
    </Link>
  );
};

export default SideCard;
