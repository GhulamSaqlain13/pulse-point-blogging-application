import React, { useContext, useEffect } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "../src/components/pages/Home";
import About from "../src/components/pages/About";
import Blogs from "../src/components/pages/Blogs";
import SingleBlog from "../src/components/pages/SingleBlog";
import Navbar from "../src/components/layout/Navbar";
import Footer from "../src/components/layout/Footer";
import { Toaster } from "react-hot-toast";
import Dashboard from "./components/pages/Dashboard";
import Register from "./components/pages/Register";
import Login from "./components/pages/Login";
import AllAuthors from "./components/pages/AllAuthors";
import { Context } from "./main";
import api from "./config/axios";
import UpdateBlog from "./components/pages/UpdateBlog";

// Layout wrapper to conditionally show Navbar/Footer
const AppLayout = () => {
  const location = useLocation();
  const hideNavFooter = ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideNavFooter && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/about" element={<About />} />
        <Route path="/authors" element={<AllAuthors />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/blog/update/:id" element={<UpdateBlog />} />
      </Routes>
      {!hideNavFooter && <Footer />}
      <Toaster />
    </>
  );
};

const App = () => {
  const { setUser, setIsAuthenticated, setBlogs, setLoading } =
    useContext(Context);
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [userRes, blogsRes] = await Promise.allSettled([
          api.get("/api/v1/user/myprofile"),
          api.get("/api/v1/blog/all"),
        ]);

        if (userRes.status === "fulfilled") {
          setUser(userRes.value.data.user);
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          setUser({});
        }

        if (blogsRes.status === "fulfilled") {
          setBlogs(blogsRes.value.data.allBlogs);
        } else {
          setBlogs([]);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []); // Run only once on mount
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
};

export default App;
