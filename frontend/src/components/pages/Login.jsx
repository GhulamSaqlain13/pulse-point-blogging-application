import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import axios from "axios";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import Logo from "../ui/Logo";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Reader");

  const { isAuthenticated, setIsAuthenticated, setUser } = useContext(Context);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(
        "http://localhost:8000/api/v1/user/login",
        { email, password, role },
        {
          withCredentials: true,
          headers: { "Content-Type": "application/json" },
        }
      );
      toast.success(data.message);
      setIsAuthenticated(true);
      setUser(data.user);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed");
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/" />;
  }

  return (
    <div className="page">
      <div className="auth">
        {/* Visual Side */}
        <div className="auth-visual">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800"
            alt="Welcome"
          />
          <blockquote>
            "The best stories are the ones you can't stop thinking about."
            <cite>— Welcome back to Pulse Point</cite>
          </blockquote>
        </div>

        {/* Form Side */}
        <div className="auth-form">
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: "24px" }}>
              <Logo />
            </div>
            <h1>Welcome back</h1>
            <p className="sub">Log in to keep reading and writing.</p>

            {/* Role Toggle */}
            <div className="role-toggle">
              <button
                type="button"
                className={role === "Reader" ? "active" : ""}
                onClick={() => setRole("Reader")}
              >
                Reader
              </button>
              <button
                type="button"
                className={role === "Author" ? "active" : ""}
                onClick={() => setRole("Author")}
              >
                Author
              </button>
            </div>

            <div className="field">
              <label>Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button
              variant="primary"
              type="submit"
              style={{ width: "100%", height: "48px", marginTop: "6px" }}
            >
              Log in
            </Button>

            <p className="auth-switch">
              Don't have an account? <Link to="/register">Register now</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
