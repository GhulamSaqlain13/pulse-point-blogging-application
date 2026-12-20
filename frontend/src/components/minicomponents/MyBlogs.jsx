import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import { Context } from "../../main";

const MyBlogs = () => {
  const [myBlogs, setMyBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { blogs } = useContext(Context);

  useEffect(() => {
    const fetchMyBlogs = async () => {
      try {
        const { data } = await axios.get(
          "http://localhost:8000/api/v1/blog/myblogs",
          { withCredentials: true }
        );
        setMyBlogs(data.blogs);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchMyBlogs();
  }, []);

  const deleteBlogHandler = async (id) => {
    try {
      const res = await axios.delete(
        `http://localhost:8000/api/v1/blog/delete/${id}`,
        { withCredentials: true }
      );
      toast.success(res.data.message);
      setMyBlogs((prevBlogs) => prevBlogs.filter((blog) => blog._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete");
    }
  };

  // Calculate stats
  const publishedCount = myBlogs.filter((b) => b.published !== false).length;
  const draftCount = myBlogs.length - publishedCount;

  return (
    <>
      <div className="dash-top">
        <h1>My Blogs</h1>
        <Link to="/blogs" className="btn">
          View all blogs →
        </Link>
      </div>

      {/* KPIs */}
      <div className="kpis">
        <div className="kpi">
          <span>Total Posts</span>
          <b>{myBlogs.length}</b>
        </div>
        <div className="kpi">
          <span>Published</span>
          <b>{publishedCount}</b>
          <small>+{publishedCount > 0 ? "100%" : "0%"}</small>
        </div>
        <div className="kpi">
          <span>Drafts</span>
          <b>{draftCount}</b>
        </div>
        <div className="kpi">
          <span>Total Views</span>
          <b>{Math.floor(Math.random() * 1000 + 100)}</b>
          <small>+12%</small>
        </div>
      </div>

      {/* Blogs Table */}
      <div className="panel">
        <h2>All Posts</h2>
        {loading ? (
          <p style={{ color: "var(--ink-3)" }}>Loading...</p>
        ) : myBlogs && myBlogs.length > 0 ? (
          <table className="table">
            <thead>
              <tr>
                <th>Post</th>
                <th className="hide-sm">Category</th>
                <th className="hide-sm">Status</th>
                <th className="hide-sm">Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {myBlogs.map((blog) => (
                <tr key={blog._id}>
                  <td>
                    <div className="post">
                      {blog.mainImage && (
                        <img src={blog.mainImage.url} alt="" />
                      )}
                      <span>{blog.title}</span>
                    </div>
                  </td>
                  <td className="hide-sm">
                    <span className="chip">{blog.category}</span>
                  </td>
                  <td className="hide-sm">
                    <span className="status pub">Published</span>
                  </td>
                  <td className="hide-sm">
                    {blog.createdAt
                      ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })
                      : "—"}
                  </td>
                  <td>
                    <div className="row-actions">
                      <Link to={`/blog/${blog._id}`} className="btn">
                        View
                      </Link>
                      <Link to={`/blog/update/${blog._id}`} className="btn">
                        Edit
                      </Link>
                      <Button onClick={() => deleteBlogHandler(blog._id)}>
                        Delete
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <p>You haven't posted any blogs yet.</p>
            <p style={{ marginTop: "10px" }}>
              <Link to="#" className="link-arrow">
                Create your first post →
              </Link>
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default MyBlogs;
