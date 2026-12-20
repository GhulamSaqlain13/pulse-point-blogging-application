import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import api from "../../config/axios";
import { AuthorCard, AuthorCardSkeleton } from "../ui";

const AllAuthors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { blogs } = useContext(Context);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const { data } = await api.get("/api/v1/user/authors");
        setAuthors(data.authors);
      } catch (error) {
        console.error("Failed to fetch authors:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchAuthors();
  }, []);

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="wrap page-hero">
        <div className="eyebrow">Community</div>
        <h1>Meet the people behind the stories.</h1>
        <p>
          Every author on Pulse Point writes from experience. Follow the ones you
          like and never miss a post.
        </p>
      </div>

      {/* Authors Grid */}
      <div className="wrap section" style={{ paddingTop: "20px" }}>
        {loading ? (
          <div className="authors-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <AuthorCardSkeleton key={i} />
            ))}
          </div>
        ) : authors && authors.length > 0 ? (
          <div className="authors-grid">
            {authors.map((author) => (
              <AuthorCard
                key={author._id}
                author={author}
                blogCount={
                  blogs.filter((b) => b.createdBy?._id === author._id).length
                }
              />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No authors found.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AllAuthors;
