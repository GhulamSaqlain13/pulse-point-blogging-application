import React from "react";
import Button from "./Button";

const AuthorCard = ({ author, blogCount = 0 }) => {
  return (
    <div className="author-card">
      <img
        src={author.avatar?.url || "/placeholder-avatar.jpg"}
        alt={author.name}
        className="av"
      />
      <h3>{author.name}</h3>
      <p className="role">{author.education || "Writer"}</p>
      <div className="author-stats">
        <div>
          <b>{blogCount}</b> posts
        </div>
        <div>
          <b>{Math.floor(Math.random() * 500 + 100)}</b> readers
        </div>
      </div>
      <Button>Follow</Button>
    </div>
  );
};

export default AuthorCard;
