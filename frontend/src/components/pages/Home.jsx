import React, { useContext, useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Context } from "../../main";
import api from "../../config/axios";
import {
  BlogCard,
  TrendCard,
  SideCard,
  CategoryPill,
  categories,
  AuthorCard,
  TechnologyIcon,
  LifestyleIcon,
  TravelIcon,
  BusinessIcon,
  SportsIcon,
  EconomyIcon,
  BlogCardSkeleton,
  TrendCardSkeleton,
  SideCardSkeleton,
  AuthorCardSkeleton,
  FeatureSkeleton,
} from "../ui";
import Button from "../ui/Button";

const Home = () => {
  const { blogs, loading } = useContext(Context);
  const [authors, setAuthors] = useState([]);
  const [authorsLoading, setAuthorsLoading] = useState(true);
  const scrollerRef = useRef(null);

  // Fetch authors from API
  useEffect(() => {
    const fetchAuthors = async () => {
      setAuthorsLoading(true);
      try {
        const { data } = await api.get("/api/v1/user/authors");
        setAuthors(data.authors || []);
      } catch (error) {
        console.log("Error fetching authors:", error);
      } finally {
        setAuthorsLoading(false);
      }
    };
    fetchAuthors();
  }, []);

  // Get featured blog (first one)
  const featuredBlog = blogs[0];
  // Get side stack blogs (next 2)
  const sideBlogs = blogs.slice(1, 3);
  // Get trending blogs (next 5)
  const trendingBlogs = blogs.slice(0, 5);
  // Get latest blogs (next 6)
  const latestBlogs = blogs.slice(0, 6);

  const scrollTrend = (direction) => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollBy({
        left: direction * 320,
        behavior: "smooth",
      });
    }
  };

  // Show skeleton while loading
  if (loading) {
    return (
      <div className="page">
        {/* Hero Skeleton */}
        <div className="wrap hero">
          <div className="hero-grid">
            <FeatureSkeleton />
            <div className="side-stack">
              <SideCardSkeleton />
              <SideCardSkeleton />
              <div className="newsletter-mini">
                <h3>Stay in the loop</h3>
                <p>Get weekly highlights and exclusive stories in your inbox.</p>
                <div className="inline-form">
                  <input type="email" placeholder="your@email.com" disabled />
                  <Button variant="accent" disabled>→</Button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Skeleton */}
        <div className="wrap section" style={{ paddingTop: "56px" }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">This week</div>
              <h2>Trending now</h2>
            </div>
          </div>
          <div className="scroller">
            {[1, 2, 3, 4].map((i) => (
              <TrendCardSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* Latest Blogs Skeleton */}
        <div className="wrap section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">Fresh off the press</div>
              <h2>Latest blogs</h2>
            </div>
          </div>
          <div className="grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <BlogCardSkeleton key={i} />
            ))}
          </div>
        </div>

        {/* Authors Skeleton */}
        <div className="wrap section" style={{ paddingTop: 0 }}>
          <div className="section-head">
            <div>
              <div className="eyebrow">The voices</div>
              <h2>Popular authors</h2>
            </div>
          </div>
          <div className="authors-grid">
            {[1, 2, 3, 4].map((i) => (
              <AuthorCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Show empty state if no blogs after loading
  if (!blogs || blogs.length === 0) {
    return (
      <div className="page">
        <div className="wrap" style={{ padding: "100px 24px", textAlign: "center" }}>
          <h2>Welcome to Pulse Point</h2>
          <p style={{ color: "var(--ink-2)", marginTop: "12px" }}>
            No stories yet. Be the first to share your thoughts!
          </p>
        </div>
      </div>
    );
  }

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
                    {featuredBlog.createdAt
                      ? new Date(featuredBlog.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          }
                        )
                      : "Recently"}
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
          {categories.map((cat) => {
            // Calculate actual count from blogs
            const count = cat.name === "All"
              ? blogs.length
              : blogs.filter(blog => blog.category === cat.name).length;
            return (
              <CategoryPill
                key={cat.name}
                name={cat.name}
                count={count}
                linkTo={cat.name === "All" ? "/blogs" : `/blogs?category=${cat.name}`}
              />
            );
          })}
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
          {authorsLoading ? (
            [1, 2, 3, 4].map((i) => <AuthorCardSkeleton key={i} />)
          ) : authors.length > 0 ? (
            authors.slice(0, 4).map((author) => (
              <AuthorCard
                key={author._id}
                author={author}
                blogCount={blogs.filter((b) => b.createdBy === author._id).length}
              />
            ))
          ) : null}
        </div>
      </div>

      {/* Categories to Explore Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <div>
            <div className="eyebrow">Discover</div>
            <h2>Categories to explore</h2>
          </div>
        </div>
        <div className="category-cards">
          {[
            { name: "Technology", icon: <TechnologyIcon size={24} />, desc: "Latest in tech, AI, and innovation", color: "#3b82f6" },
            { name: "Lifestyle", icon: <LifestyleIcon size={24} />, desc: "Health, wellness, and daily living", color: "#10b981" },
            { name: "Travel", icon: <TravelIcon size={24} />, desc: "Adventures and destinations worldwide", color: "#f59e0b" },
            { name: "Business", icon: <BusinessIcon size={24} />, desc: "Entrepreneurship and market insights", color: "#8b5cf6" },
            { name: "Sports", icon: <SportsIcon size={24} />, desc: "Games, fitness, and athlete stories", color: "#ef4444" },
            { name: "Economy", icon: <EconomyIcon size={24} />, desc: "Finance, markets, and economics", color: "#06b6d4" },
          ].map((cat) => (
            <Link
              key={cat.name}
              to={`/blogs?category=${cat.name}`}
              className="category-card"
              style={{ "--cat-color": cat.color }}
            >
              <span className="cat-icon">{cat.icon}</span>
              <h4>{cat.name}</h4>
              <p>{cat.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="wrap section" style={{ paddingTop: 0, paddingBottom: "60px" }}>
        <div className="cta-banner">
          <div className="cta-content">
            <h2>Ready to share your story?</h2>
            <p>
              Join thousands of writers and readers. Create your account and start
              publishing today — it only takes a minute.
            </p>
            <div className="cta-buttons">
              <Link to="/register" className="btn primary">
                Get started free
              </Link>
              <Link to="/about" className="btn">
                Learn more
              </Link>
            </div>
          </div>
          <div className="cta-visual">
            <img
              src="https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=600"
              alt="Start writing"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
