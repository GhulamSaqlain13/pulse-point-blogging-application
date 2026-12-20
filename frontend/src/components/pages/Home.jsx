import React, { useContext, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../main";
import {
  BlogCard,
  TrendCard,
  SideCard,
  CategoryPill,
  categories,
  AuthorCard,
} from "../ui";
import Button from "../ui/Button";

const Home = () => {
  const { blogs } = useContext(Context);
  const [activeCategory, setActiveCategory] = useState("All");
  const scrollerRef = useRef(null);

  // Get featured blog (first one)
  const featuredBlog = blogs[0];
  // Get side stack blogs (next 2)
  const sideBlogs = blogs.slice(1, 3);
  // Get trending blogs (next 5)
  const trendingBlogs = blogs.slice(0, 5);
  // Get latest blogs (next 6)
  const latestBlogs = blogs.slice(0, 6);
  // Get unique authors
  const uniqueAuthors = blogs.reduce((acc, blog) => {
    const authorId = blog.createdBy?._id;
    if (authorId && !acc.find((a) => a._id === authorId)) {
      acc.push(blog.createdBy);
    }
    return acc;
  }, []);

  const scrollTrend = (direction) => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: direction * 320,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="page">
      {/* Hero Section */}
      <div className="wrap hero">
        <div className="hero-grid">
          {featuredBlog && (
            <Link to={`/blog/${featuredBlog._id}`} className="feature">
              <img
                src={featuredBlog.mainImage?.url || "/placeholder.jpg"}
                alt={featuredBlog.title}
              />
              <div className="inner">
                <span className="chip on-img">{featuredBlog.category}</span>
                <h1>{featuredBlog.title}</h1>
                <p>{featuredBlog.intro?.substring(0, 150)}...</p>
                <div className="meta">
                  <img
                    src={featuredBlog.createdBy?.avatar?.url}
                    alt=""
                    className="avatar"
                  />
                  <span>
                    {featuredBlog.authorName || featuredBlog.createdBy?.name}
                  </span>
                  <span className="dot"></span>
                  <span>
                    {new Date(featuredBlog.createdAt).toLocaleDateString(
                      "en-US",
                      {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      }
                    )}
                  </span>
                </div>
              </div>
            </Link>
          )}

          <div className="side-stack">
            {sideBlogs.map((blog) => (
              <SideCard key={blog._id} blog={blog} />
            ))}

            {/* Newsletter Mini */}
            <div className="newsletter-mini">
              <h3>Stay in the loop</h3>
              <p>Get weekly highlights and exclusive stories in your inbox.</p>
              <div className="inline-form">
                <input type="email" placeholder="your@email.com" />
                <Button variant="accent">→</Button>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="cats">
          {categories.map((cat) => (
            <CategoryPill
              key={cat.name}
              name={cat.name}
              icon={cat.icon}
              count={cat.count}
              active={activeCategory === cat.name}
              onClick={setActiveCategory}
            />
          ))}
        </div>
      </div>

      {/* Trending Section */}
      <div className="wrap section" style={{ paddingTop: "56px" }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">This week</div>
            <h2>Trending now</h2>
          </div>
          <div className="scroll-btns">
            <Button icon onClick={() => scrollTrend(-1)} aria-label="Previous">
              ←
            </Button>
            <Button icon onClick={() => scrollTrend(1)} aria-label="Next">
              →
            </Button>
          </div>
        </div>
        <div className="scroller" ref={scrollerRef}>
          {trendingBlogs.map((blog, index) => (
            <TrendCard key={blog._id} blog={blog} index={index} />
          ))}
        </div>
      </div>

      {/* Latest Blogs Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Fresh off the press</div>
            <h2>Latest blogs</h2>
          </div>
          <Link className="link-arrow" to="/blogs">
            View all →
          </Link>
        </div>
        <div className="grid">
          {latestBlogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      </div>

      {/* Popular Authors Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">The voices</div>
            <h2>Popular authors</h2>
          </div>
          <Link className="link-arrow" to="/authors">
            All authors →
          </Link>
        </div>
        <div className="authors-grid">
          {uniqueAuthors.slice(0, 4).map((author) => (
            <AuthorCard
              key={author._id}
              author={author}
              blogCount={
                blogs.filter((b) => b.createdBy?._id === author._id).length
              }
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
