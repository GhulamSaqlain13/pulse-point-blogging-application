import React from "react";
import { Link } from "react-router-dom";

// Pulse Point heartbeat icon
const PulseMark = ({ size = 30 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 32 32"
    style={{ display: "block" }}
  >
    <defs>
      <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#e2552d" />
        <stop offset="100%" stopColor="#ff6a3d" />
      </linearGradient>
    </defs>
    <rect width="32" height="32" rx="8" fill="url(#logoGrad)" />
    {/* Pulse/heartbeat line */}
    <path
      d="M4 16 L10 16 L12 10 L16 22 L20 10 L22 16 L28 16"
      fill="none"
      stroke="#fff"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Logo = ({ size = "default", linkTo = "/", variant = "default" }) => {
  const isLarge = size === "large";
  const markSize = isLarge ? 36 : 30;
  const isLight = variant === "light";

  return (
    <Link
      to={linkTo}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontSize: isLarge ? "1.8rem" : "1.5rem",
        textDecoration: "none",
        color: "inherit"
      }}
    >
      <PulseMark size={markSize} />
      <span style={{
        fontFamily: "var(--serif)",
        fontWeight: 700,
        letterSpacing: "-0.03em",
        color: isLight ? "#fff" : "var(--ink)"
      }}>
        Pulse<span style={{ color: "var(--accent)" }}>Point</span>
      </span>
    </Link>
  );
};

// Standalone SVG logo icon for special uses
export const LogoIcon = ({ size = 32 }) => <PulseMark size={size} />;

export default Logo;
