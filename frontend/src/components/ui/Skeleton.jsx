import React from "react";

// Base skeleton element
const Skeleton = ({ width, height, radius, className = "", style = {} }) => (
  <div
    className={`skeleton ${className}`}
    style={{
      width: width || "100%",
      height: height || "20px",
      borderRadius: radius || "8px",
      ...style,
    }}
  />
);

// Blog card skeleton
export const BlogCardSkeleton = () => (
  <div className="card skeleton-card">
    <div className="img">
      <Skeleton height="200px" radius="12px" />
    </div>
    <div className="body">
      <Skeleton width="60px" height="24px" radius="20px" style={{ marginBottom: "12px" }} />
      <Skeleton height="24px" style={{ marginBottom: "8px" }} />
      <Skeleton width="80%" height="24px" style={{ marginBottom: "12px" }} />
      <Skeleton width="100%" height="16px" style={{ marginBottom: "6px" }} />
      <Skeleton width="70%" height="16px" style={{ marginBottom: "16px" }} />
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Skeleton width="32px" height="32px" radius="50%" />
        <Skeleton width="80px" height="14px" />
        <Skeleton width="60px" height="14px" />
      </div>
    </div>
  </div>
);

// Trend card skeleton
export const TrendCardSkeleton = () => (
  <div className="trend skeleton-card" style={{ pointerEvents: "none" }}>
    <Skeleton className="trend-img" height="100%" radius="16px" style={{ position: "absolute", inset: 0 }} />
  </div>
);

// Side card skeleton
export const SideCardSkeleton = () => (
  <div className="side-card skeleton-card" style={{ pointerEvents: "none" }}>
    <Skeleton width="120px" height="90px" radius="10px" style={{ flexShrink: 0 }} />
    <div style={{ flex: 1 }}>
      <Skeleton width="50px" height="18px" radius="20px" style={{ marginBottom: "8px" }} />
      <Skeleton height="18px" style={{ marginBottom: "4px" }} />
      <Skeleton width="80%" height="18px" />
    </div>
  </div>
);

// Author card skeleton
export const AuthorCardSkeleton = () => (
  <div className="author-card skeleton-card" style={{ pointerEvents: "none" }}>
    <Skeleton width="72px" height="72px" radius="50%" style={{ marginBottom: "16px" }} />
    <Skeleton width="120px" height="20px" style={{ marginBottom: "6px" }} />
    <Skeleton width="80px" height="14px" style={{ marginBottom: "12px" }} />
    <Skeleton width="100px" height="14px" />
  </div>
);

// Feature/Hero skeleton
export const FeatureSkeleton = () => (
  <div className="feature skeleton-card" style={{ pointerEvents: "none" }}>
    <Skeleton height="100%" radius="0" style={{ position: "absolute", inset: 0 }} />
  </div>
);

// Article/Single blog skeleton
export const ArticleSkeleton = () => (
  <>
    <header className="article-head">
      <Skeleton width="80px" height="28px" radius="20px" style={{ marginBottom: "20px" }} />
      <Skeleton height="48px" style={{ marginBottom: "12px" }} />
      <Skeleton width="70%" height="48px" style={{ marginBottom: "24px" }} />
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <Skeleton width="44px" height="44px" radius="50%" />
        <Skeleton width="100px" height="16px" />
        <Skeleton width="120px" height="16px" />
        <Skeleton width="80px" height="16px" />
      </div>
    </header>
    <div className="article-cover">
      <Skeleton height="400px" radius="20px" />
    </div>
    <div className="article-layout">
      <aside className="share">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} width="40px" height="40px" radius="10px" />
        ))}
      </aside>
      <article className="prose">
        <Skeleton height="24px" style={{ marginBottom: "12px" }} />
        <Skeleton height="24px" style={{ marginBottom: "12px" }} />
        <Skeleton width="90%" height="24px" style={{ marginBottom: "32px" }} />
        <Skeleton height="32px" style={{ marginBottom: "16px" }} />
        <Skeleton height="20px" style={{ marginBottom: "8px" }} />
        <Skeleton height="20px" style={{ marginBottom: "8px" }} />
        <Skeleton width="60%" height="20px" />
      </article>
      <nav className="toc">
        <Skeleton width="80px" height="14px" style={{ marginBottom: "16px" }} />
        <Skeleton width="120px" height="16px" style={{ marginBottom: "10px" }} />
        <Skeleton width="100px" height="16px" style={{ marginBottom: "10px" }} />
        <Skeleton width="140px" height="16px" />
      </nav>
    </div>
  </>
);

// Dashboard blog row skeleton
export const BlogRowSkeleton = () => (
  <div className="blog-row skeleton-card" style={{ pointerEvents: "none" }}>
    <Skeleton width="100px" height="70px" radius="8px" style={{ flexShrink: 0 }} />
    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "8px" }}>
      <Skeleton height="18px" />
      <Skeleton width="60%" height="14px" />
    </div>
    <div style={{ display: "flex", gap: "8px" }}>
      <Skeleton width="70px" height="36px" radius="8px" />
      <Skeleton width="70px" height="36px" radius="8px" />
    </div>
  </div>
);

export default Skeleton;
