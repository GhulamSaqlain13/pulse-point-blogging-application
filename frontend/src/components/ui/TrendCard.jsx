import React from "react";
import { Link } from "react-router-dom";
import Avatar from "./Avatar";

const TrendCard = ({ blog, index }) => {
  return (
    <Link to={`/blog/${blog._id}`} className="trend">
      <div className="img">
        <span className="num">{String(index + 1).padStart(2, "0")}</span>
        <img
          src={blog.mainImage?.url || "/placeholder.jpg"}
          alt={blog.title}
        />
      </div>
      <h3>{blog.title}</h3>
      <div className="meta">
        <Avatar
          src={blog.authorAvatar || blog.createdBy?.avatar?.url}
          alt={blog.authorName || blog.createdBy?.name}
        />
        <span>{blog.authorName || blog.createdBy?.name}</span>
        <span className="dot"></span>
        <span>
          {blog.createdAt
            ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })
            : "Recently"}
        </span>
      </div>
    </Link>
  );
};

export default TrendCard;
