import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import axios from "axios";
import { AuthorCard } from "../ui";

const AllAuthors = () => {
  const [authors, setAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const { blogs } = useContext(Context);

  useEffect(() => {
    const fetchAuthors = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:8000/api/v1/user/authors",
          { withCredentials: true }
        );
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
          <div className="empty">
            <p>Loading authors...</p>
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
