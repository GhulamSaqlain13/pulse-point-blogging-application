import React from "react";

const About = () => {
  return (
    <div className="page">
      {/* About Grid Section */}
      <div className="wrap section">
        <div className="about-grid">
          <div>
            <div className="eyebrow">About ZetaBlog</div>
            <h1
              style={{
                fontSize: "clamp(2.2rem, 4.5vw, 3.4rem)",
                margin: "14px 0 18px",
              }}
            >
              A home for writers who have something worth saying.
            </h1>
            <p
              style={{
                color: "var(--ink-2)",
                fontSize: "1.08rem",
                marginBottom: "14px",
              }}
            >
              ZetaBlog is an open publishing platform. Readers discover
              thoughtful posts across six categories, and authors get a clean
              dashboard to write, publish, and track how their work performs.
            </p>
            <p style={{ color: "var(--ink-2)", fontSize: "1.08rem" }}>
              Built on the MERN stack with secure JWT authentication, image
              uploads, and role-based access for Readers and Authors.
            </p>
            <div className="stats">
              <div className="stat">
                <b>1.2k</b>
                <span>Published posts</span>
              </div>
              <div className="stat">
                <b>340</b>
                <span>Authors</span>
              </div>
              <div className="stat">
                <b>48k</b>
                <span>Monthly readers</span>
              </div>
            </div>
          </div>
          <img
            src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800"
            alt="Writing desk"
            style={{ borderRadius: "22px", aspectRatio: "4/5", objectFit: "cover", width: "100%" }}
          />
        </div>
      </div>

      {/* Values Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2>What we care about</h2>
        </div>
        <div className="values">
          <div className="value">
            <div className="ic">✎</div>
            <h3>Writing first</h3>
            <p>
              A distraction-free editor with structured sections, so every post
              reads well on any screen.
            </p>
          </div>
          <div className="value">
            <div className="ic">◎</div>
            <h3>Readers in control</h3>
            <p>
              No noise. Clean typography, light and dark modes, and categories
              that make finding things easy.
            </p>
          </div>
          <div className="value">
            <div className="ic">⌁</div>
            <h3>Insight for authors</h3>
            <p>
              See what is published, what is in draft, and how your stories are
              doing, all from one dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Tech Stack Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="panel">
          <h2>Built with modern tech</h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "20px",
              marginTop: "20px",
            }}
          >
            <div>
              <strong style={{ color: "var(--accent)" }}>Frontend</strong>
              <p style={{ color: "var(--ink-2)", fontSize: "0.9rem" }}>
                React, React Router, Axios, React Hot Toast
              </p>
            </div>
            <div>
              <strong style={{ color: "var(--accent)" }}>Backend</strong>
              <p style={{ color: "var(--ink-2)", fontSize: "0.9rem" }}>
                Node.js, Express, MongoDB, Mongoose
              </p>
            </div>
            <div>
              <strong style={{ color: "var(--accent)" }}>Authentication</strong>
              <p style={{ color: "var(--ink-2)", fontSize: "0.9rem" }}>
                JWT, bcrypt, HTTP-only cookies
              </p>
            </div>
            <div>
              <strong style={{ color: "var(--accent)" }}>Storage</strong>
              <p style={{ color: "var(--ink-2)", fontSize: "0.9rem" }}>
                Cloudinary for image uploads
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
