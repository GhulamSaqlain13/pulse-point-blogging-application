import React, { useState, useContext } from "react";
import { useLocation, useNavigate, Link, NavLink } from "react-router-dom";
import { Context } from "../../main";
import api from "../../config/axios";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import { SunIcon, MoonIcon } from "../ui/Icons";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { mode, setMode, isAuthenticated, setIsAuthenticated, user, searchQuery, setSearchQuery } =
    useContext(Context);

  const isDashboard = location.pathname === "/dashboard";

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    document.documentElement.setAttribute(
      "data-theme",
      newMode === "dark" ? "dark" : "light"
    );
  };

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.get("/api/v1/user/logout");
      toast.success(data.message);
    } catch (error) {
      // Ignore error - still logout locally
    }
    // Always clear local state regardless of API result
    setIsAuthenticated(false);
    navigate("/");
  };

  if (isDashboard) return null;

  return (
    <header className="nav" id="nav">
      <div className="wrap">
        <Logo />

        <nav className="nav-links">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Home
          </NavLink>
          <NavLink
            to="/blogs"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Blogs
          </NavLink>
          <NavLink
            to="/authors"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            Authors
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            About
          </NavLink>
        </nav>

        <div className="nav-right">
          <label className="search">
            <svg
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              placeholder="Search stories..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                // Navigate to blogs page when user starts typing
                if (e.target.value && location.pathname !== "/blogs") {
                  navigate("/blogs");
                }
              }}
            />
          </label>

          <Button icon onClick={toggleTheme} aria-label="Toggle theme">
            {mode === "dark" ? <SunIcon /> : <MoonIcon />}
          </Button>

          {isAuthenticated && user?.role === "Author" && (
            <Link to="/dashboard" className="btn hide-sm">
              Dashboard
            </Link>
          )}

          {!isAuthenticated ? (
            <Link to="/login" className="btn primary hide-sm">
              Log in
            </Link>
          ) : (
            <Button className="hide-sm" onClick={handleLogout}>
              Logout
            </Button>
          )}

          <Button
            icon
            className="burger"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </Button>
        </div>
      </div>

      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMobileOpen(false)}>
          Home
        </Link>
        <Link to="/blogs" onClick={() => setMobileOpen(false)}>
          Blogs
        </Link>
        <Link to="/authors" onClick={() => setMobileOpen(false)}>
          Authors
        </Link>
        <Link to="/about" onClick={() => setMobileOpen(false)}>
          About
        </Link>
        {isAuthenticated && user?.role === "Author" && (
          <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
            Dashboard
          </Link>
        )}
        {!isAuthenticated ? (
          <Link to="/login" onClick={() => setMobileOpen(false)}>
            Log in
          </Link>
        ) : (
          <button onClick={(e) => { setMobileOpen(false); handleLogout(e); }}>Logout</button>
        )}
      </div>
    </header>
  );
};

export default Navbar;
