import React from "react";
import { PenIcon, TargetIcon, ChartIcon } from "../ui/Icons";

const About = () => {
  return (
    <div className="page">
      {/* About Grid Section */}
      <div className="wrap section">
        <div className="about-grid">
          <div>
            <div className="eyebrow">About Pulse Point</div>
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
              Pulse Point is an open publishing platform where stories come alive.
              Whether you're sharing travel adventures, tech insights, business
              lessons, or lifestyle tips — your voice matters here.
            </p>
            <p style={{ color: "var(--ink-2)", fontSize: "1.08rem" }}>
              We believe great stories deserve a beautiful home. That's why we've
              created a clean, distraction-free reading experience that puts your
              content first.
            </p>
            <div className="stats">
              <div className="stat">
                <b>1.2k</b>
                <span>Published stories</span>
              </div>
              <div className="stat">
                <b>340</b>
                <span>Writers</span>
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
            <div className="ic"><PenIcon size={20} /></div>
            <h3>Writing first</h3>
            <p>
              A distraction-free editor with structured sections, so every post
              reads well on any screen.
            </p>
          </div>
          <div className="value">
            <div className="ic"><TargetIcon size={20} /></div>
            <h3>Readers in control</h3>
            <p>
              No noise. Clean typography, light and dark modes, and categories
              that make finding things easy.
            </p>
          </div>
          <div className="value">
            <div className="ic"><ChartIcon size={20} /></div>
            <h3>Insight for authors</h3>
            <p>
              See what is published, what is in draft, and how your stories are
              doing, all from one dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div className="panel" style={{ textAlign: "center", padding: "48px" }}>
          <h2 style={{ marginBottom: "16px" }}>Our Mission</h2>
          <p style={{ color: "var(--ink-2)", maxWidth: "600px", margin: "0 auto", fontSize: "1.1rem", lineHeight: "1.7" }}>
            To create a space where thoughtful writing thrives. We connect curious
            readers with passionate writers across topics that matter — from personal
            growth to global trends. Every story shared here has the power to inspire,
            inform, and spark meaningful conversations.
          </p>
        </div>
      </div>

      {/* Join Section */}
      <div className="wrap section" style={{ paddingTop: 0 }}>
        <div style={{
          background: "var(--ink)",
          color: "var(--bg)",
          borderRadius: "22px",
          padding: "48px",
          textAlign: "center"
        }}>
          <h2 style={{ marginBottom: "12px" }}>Ready to start writing?</h2>
          <p style={{ opacity: 0.8, maxWidth: "500px", margin: "0 auto 24px" }}>
            Join our community of writers and share your unique perspective with readers worldwide.
          </p>
          <a href="/register" className="btn accent" style={{ height: "48px", padding: "0 32px" }}>
            Create your account
          </a>
        </div>
      </div>
    </div>
  );
};

export default About;
