import React from "react";
import { Link } from "react-router-dom";
import Chip from "./Chip";
import Avatar from "./Avatar";

const BlogCard = ({ blog }) => {
  return (
    <Link to={`/blog/${blog._id}`} className="card">
      <div className="img">
        <img
          src={blog.mainImage?.url || "/placeholder.jpg"}
          alt={blog.title}
        />
        <Chip onImage>{blog.category}</Chip>
      </div>
      <div className="body">
        <h3>{blog.title}</h3>
        <p>{blog.intro?.substring(0, 120)}...</p>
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
      </div>
    </Link>
  );
};

export default BlogCard;
