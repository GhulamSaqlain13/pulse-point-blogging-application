import React, { useState, useContext, useEffect } from "react";
import { Context } from "../../main";
import { Navigate, useParams } from "react-router-dom";
import axios from "axios";
import { Chip, Avatar } from "../ui";
import Button from "../ui/Button";
import { TwitterIcon, LinkedInIcon, LinkIcon, BookmarkIcon } from "../ui/Icons";

const SingleBlog = () => {
  const { isAuthenticated } = useContext(Context);
  const { id } = useParams();
  const [blog, setBlog] = useState({});
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const getSingleBlog = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8000/api/v1/blog/singleblog/${id}`,
          { withCredentials: true }
        );
        setBlog(data.blog);
      } catch (error) {
        setBlog({});
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    getSingleBlog();
  }, [id]);

  // Scroll progress
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  if (loading) {
    return (
      <div className="page">
        <div className="wrap" style={{ padding: "100px 24px", textAlign: "center" }}>
          <p>Loading article...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      {/* Progress bar */}
      <div className="progress" style={{ width: `${scrollProgress}%` }}></div>

      {/* Article Header */}
      <header className="article-head">
        <Chip>{blog.category}</Chip>
        <h1>{blog.title}</h1>
        <div className="meta">
          <Avatar src={blog.authorAvatar} alt={blog.authorName} />
          <span>{blog.authorName}</span>
          <span className="dot"></span>
          <span>
            {blog.createdAt
              ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })
              : "Recently published"}
          </span>
          <span className="dot"></span>
          <span>8 min read</span>
        </div>
      </header>

      {/* Cover Image */}
      {blog.mainImage && (
        <div className="article-cover">
          <img src={blog.mainImage.url} alt={blog.title} />
        </div>
      )}

      {/* Article Layout */}
      <div className="article-layout">
        {/* Share buttons */}
        <aside className="share">
          <Button icon aria-label="Share on Twitter">
            <TwitterIcon />
          </Button>
          <Button icon aria-label="Share on LinkedIn">
            <LinkedInIcon />
          </Button>
          <Button icon aria-label="Copy link">
            <LinkIcon />
          </Button>
          <Button icon aria-label="Bookmark">
            <BookmarkIcon />
          </Button>
        </aside>

        {/* Article Content */}
        <article className="prose">
          <p className="intro">{blog.intro}</p>

          {blog.paraOneTitle && (
            <>
              <h2>{blog.paraOneTitle}</h2>
              <p>{blog.paraOneDescription}</p>
              {blog.paraOneImage && (
                <figure>
                  <img src={blog.paraOneImage.url} alt={blog.paraOneTitle} />
                </figure>
              )}
            </>
          )}

          {blog.paraTwoTitle && (
            <>
              <h2>{blog.paraTwoTitle}</h2>
              <p>{blog.paraTwoDescription}</p>
              {blog.paraTwoImage && (
                <figure>
                  <img src={blog.paraTwoImage.url} alt={blog.paraTwoTitle} />
                </figure>
              )}
            </>
          )}

          {blog.paraThreeTitle && (
            <>
              <h2>{blog.paraThreeTitle}</h2>
              <p>{blog.paraThreeDescription}</p>
              {blog.paraThreeImage && (
                <figure>
                  <img src={blog.paraThreeImage.url} alt={blog.paraThreeTitle} />
                </figure>
              )}
            </>
          )}

          {/* Author Box */}
          <div className="author-box">
            <Avatar src={blog.authorAvatar} alt={blog.authorName} size="lg" />
            <div>
              <strong>{blog.authorName}</strong>
              <p style={{ color: "var(--ink-2)", fontSize: "0.9rem", margin: 0 }}>
                Writer at Pulse Point. Passionate about sharing knowledge and stories.
              </p>
            </div>
          </div>
        </article>

        {/* Table of Contents */}
        <nav className="toc">
          <div className="eyebrow" style={{ marginBottom: "12px" }}>
            Contents
          </div>
          {blog.paraOneTitle && <a href="#section-1">{blog.paraOneTitle}</a>}
          {blog.paraTwoTitle && <a href="#section-2">{blog.paraTwoTitle}</a>}
          {blog.paraThreeTitle && <a href="#section-3">{blog.paraThreeTitle}</a>}
        </nav>
      </div>
    </div>
  );
};

export default SingleBlog;
