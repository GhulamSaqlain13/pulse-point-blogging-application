import React, { useState, useContext } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import CreateBlog from "../minicomponents/CreateBlog";
import MyProfile from "../minicomponents/MyProfile";
import MyBlogs from "../minicomponents/MyBlogs";
import Chart from "../minicomponents/Chart";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import { GridIcon, PlusIcon, ChartIcon, UserIcon, SunIcon, MoonIcon, LogoutIcon } from "../ui/Icons";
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
        "http://localhost:8000/api/v1/user/logout",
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
    { id: "myblogs", label: "My blogs", icon: <GridIcon size={16} /> },
    { id: "create", label: "Create blog", icon: <PlusIcon size={16} /> },
    { id: "chart", label: "Analytics", icon: <ChartIcon size={16} /> },
    { id: "profile", label: "My profile", icon: <UserIcon size={16} /> },
  ];

  return (
    <div className="page">
      <div className="dash">
        {/* Sidebar */}
        <aside className="dash-side">
          <Logo />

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
            <Button onClick={toggleTheme} style={{ width: "100%", gap: "8px" }}>
              {mode === "dark" ? <SunIcon size={16} /> : <MoonIcon size={16} />}
              {mode === "dark" ? "Light" : "Dark"}
            </Button>
            <Button
              onClick={handleLogout}
              style={{ width: "100%", marginTop: "6px", gap: "8px" }}
            >
              <LogoutIcon size={16} /> Logout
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
