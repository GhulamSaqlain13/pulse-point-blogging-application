import React, { useContext, useState } from "react";
import { Context } from "../../main";
import { BlogCard, CategoryPill, categories } from "../ui";

const Blogs = () => {
  const { blogs } = useContext(Context);
  const [activeCategory, setActiveCategory] = useState("All");
  const [sortBy, setSortBy] = useState("new");
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 9;

  // Filter by category
  const filteredBlogs =
    activeCategory === "All"
      ? blogs
      : blogs.filter((blog) => blog.category === activeCategory);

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
          Browse every post from the ZetaBlog community. Filter by category or
          search by title.
        </p>
      </div>

      <div className="wrap">
        {/* Toolbar */}
        <div className="toolbar">
          <div className="cats" style={{ padding: 0 }}>
            {categories.map((cat) => (
              <CategoryPill
                key={cat.name}
                name={cat.name}
                icon={cat.icon}
                active={activeCategory === cat.name}
                onClick={(name) => {
                  setActiveCategory(name);
                  setCurrentPage(1);
                }}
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
          {paginatedBlogs.length > 0 ? (
            paginatedBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))
          ) : (
            <div className="empty">
              <p>No blogs found in this category.</p>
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
