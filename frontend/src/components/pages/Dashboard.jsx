import React, { useState, useContext } from "react";
import { Navigate, Link, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import CreateBlog from "../minicomponents/CreateBlog";
import MyProfile from "../minicomponents/MyProfile";
import MyBlogs from "../minicomponents/MyBlogs";
import Chart from "../minicomponents/Chart";
import Button from "../ui/Button";
import axios from "axios";
import toast from "react-hot-toast";

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("myblogs");
  const { isAuthenticated, user, setIsAuthenticated, mode, setMode } =
    useContext(Context);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const { data } = await axios.get(
        "http://localhost:4000/api/v1/user/logout",
        { withCredentials: true }
      );
      setIsAuthenticated(false);
      toast.success(data.message);
      navigate("/");
    } catch (error) {
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  const toggleTheme = () => {
    const newMode = mode === "light" ? "dark" : "light";
    setMode(newMode);
    document.documentElement.setAttribute(
      "data-theme",
      newMode === "dark" ? "dark" : "light"
    );
  };

  if (!isAuthenticated) {
    return <Navigate to="/" />;
  }

  const tabs = [
    { id: "myblogs", label: "My blogs", icon: "▤" },
    { id: "create", label: "Create blog", icon: "＋" },
    { id: "chart", label: "Analytics", icon: "▦" },
    { id: "profile", label: "My profile", icon: "◉" },
  ];

  return (
    <div className="page">
      <div className="dash">
        {/* Sidebar */}
        <aside className="dash-side">
          <Link className="logo" to="/">
            <span className="mark">Z</span>Zeta<span>Blog</span>
          </Link>

          <div className="dash-user">
            <img
              src={user?.avatar?.url || "/placeholder-avatar.jpg"}
              alt={user?.name}
            />
            <div>
              <b>{user?.name}</b>
              <span>{user?.role}</span>
            </div>
          </div>

          <div className="dash-nav">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className={activeTab === tab.id ? "active" : ""}
                onClick={() => setActiveTab(tab.id)}
              >
                <span className="ic">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          <div className="dash-bottom">
            <Button onClick={toggleTheme} style={{ width: "100%" }}>
              {mode === "dark" ? "☀ Light" : "🌙 Dark"}
            </Button>
            <Button
              onClick={handleLogout}
              style={{ width: "100%", marginTop: "6px" }}
            >
              ↩ Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="dash-main">
          {activeTab === "profile" ? (
            <MyProfile />
          ) : activeTab === "create" ? (
            <CreateBlog />
          ) : activeTab === "chart" ? (
            <Chart />
          ) : (
            <MyBlogs />
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
