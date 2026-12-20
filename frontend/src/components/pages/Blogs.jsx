import React, { useContext, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Context } from "../../main";
import { BlogCard, CategoryPill, categories, BlogCardSkeleton } from "../ui";

const Blogs = () => {
  const { blogs, searchQuery, setSearchQuery, loading } = useContext(Context);
  const [searchParams, setSearchParams] = useSearchParams();
  const [sortBy, setSortBy] = useState("new");
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 9;

  // Get category from URL or default to "All"
  const activeCategory = searchParams.get("category") || "All";

  const setActiveCategory = (category) => {
    if (category === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
    setCurrentPage(1);
  };

  // Reset to page 1 when search query changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  // Filter by search query first
  const searchFilteredBlogs = searchQuery
    ? blogs.filter(
        (blog) =>
          blog.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.intro?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.authorName?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : blogs;

  // Then filter by category
  const filteredBlogs =
    activeCategory === "All"
      ? searchFilteredBlogs
      : searchFilteredBlogs.filter((blog) => blog.category === activeCategory);

  // Sort blogs
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    if (sortBy === "new") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    } else if (sortBy === "old") {
      return new Date(a.createdAt) - new Date(b.createdAt);
    }
    return 0;
  });

  // Pagination
  const totalPages = Math.ceil(sortedBlogs.length / blogsPerPage);
  const paginatedBlogs = sortedBlogs.slice(
    (currentPage - 1) * blogsPerPage,
    currentPage * blogsPerPage
  );

  return (
    <div className="page">
      {/* Page Hero */}
      <div className="wrap page-hero">
        <div className="eyebrow">The archive</div>
        <h1>Stories on travel, tech, business and everything between.</h1>
        <p>
          Browse every post from the Pulse Point community. Filter by category or
          search by title.
        </p>
      </div>

      <div className="wrap">
        {/* Toolbar */}
        <div className="toolbar">
          <div className="cats" style={{ padding: 0, flexWrap: "wrap", gap: "0.5rem" }}>
            {searchQuery && (
              <span
                className="search-indicator"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.25rem 0.75rem",
                  background: "var(--accent)",
                  color: "white",
                  borderRadius: "1rem",
                  fontSize: "0.875rem",
                }}
              >
                Searching: "{searchQuery}"
                <button
                  onClick={() => setSearchQuery("")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "white",
                    cursor: "pointer",
                    padding: 0,
                    fontSize: "1rem",
                    lineHeight: 1,
                  }}
                  aria-label="Clear search"
                >
                  ×
                </button>
              </span>
            )}
            {categories.map((cat) => (
              <CategoryPill
                key={cat.name}
                name={cat.name}
                active={activeCategory === cat.name}
                onClick={setActiveCategory}
                showCount={false}
              />
            ))}
          </div>
          <select
            className="select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="new">Newest first</option>
            <option value="old">Oldest first</option>
          </select>
        </div>

        {/* Blog Grid */}
        <div className="grid">
          {loading ? (
            [1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
              <BlogCardSkeleton key={i} />
            ))
          ) : paginatedBlogs.length > 0 ? (
            paginatedBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))
          ) : (
            <div className="empty">
              <p>
                {searchQuery
                  ? `No blogs found for "${searchQuery}".`
                  : "No blogs found in this category."}
              </p>
              {searchQuery && (
                <button
                  className="btn"
                  onClick={() => setSearchQuery("")}
                  style={{ marginTop: "1rem" }}
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="pagination">
            {currentPage > 1 && (
              <button
                className="btn"
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                ←
              </button>
            )}
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  className={`btn ${currentPage === page ? "cur" : ""}`}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              );
            })}
            {currentPage < totalPages && (
              <button
                className="btn"
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                →
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Blogs;
