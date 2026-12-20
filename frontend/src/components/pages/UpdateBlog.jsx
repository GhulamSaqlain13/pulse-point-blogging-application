import axios from "axios";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useParams, useNavigate, Link } from "react-router-dom";
import Button from "../ui/Button";
import { ImageIcon, EyeIcon, CopyIcon } from "../ui/Icons";

const UpdateBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [mainImage, setMainImage] = useState("");
  const [intro, setIntro] = useState("");
  const [paraOneTitle, setParaOneTitle] = useState("");
  const [paraOneImage, setParaOneImage] = useState("");
  const [paraOneDescription, setParaOneDescription] = useState("");
  const [paraTwoTitle, setParaTwoTitle] = useState("");
  const [paraTwoImage, setParaTwoImage] = useState("");
  const [paraTwoDescription, setParaTwoDescription] = useState("");
  const [paraThreeTitle, setParaThreeTitle] = useState("");
  const [paraThreeImage, setParaThreeImage] = useState("");
  const [paraThreeDescription, setParaThreeDescription] = useState("");
  const [mainImagePreview, setMainImagePreview] = useState("");
  const [paraOneImagePreview, setParaOneImagePreview] = useState("");
  const [paraTwoImagePreview, setParaTwoImagePreview] = useState("");
  const [paraThreeImagePreview, setParaThreeImagePreview] = useState("");
  const [title, setTitle] = useState("");
  const [published, setPublished] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:8000/api/v1/blog/singleblog/${id}`,
          { withCredentials: true }
        );
        setTitle(data.blog.title || "");
        setIntro(data.blog.intro || "");
        setCategory(data.blog.category || "");
        setPublished(data.blog.published);
        setMainImage(data.blog.mainImage?.url || "");
        setParaOneTitle(data.blog.paraOneTitle || "");
        setParaOneDescription(data.blog.paraOneDescription || "");
        setParaOneImage(data.blog.paraOneImage?.url || "");
        setParaTwoTitle(data.blog.paraTwoTitle || "");
        setParaTwoDescription(data.blog.paraTwoDescription || "");
        setParaTwoImage(data.blog.paraTwoImage?.url || "");
        setParaThreeTitle(data.blog.paraThreeTitle || "");
        setParaThreeDescription(data.blog.paraThreeDescription || "");
        setParaThreeImage(data.blog.paraThreeImage?.url || "");
      } catch (error) {
        console.log(error);
        toast.error("Failed to load blog");
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  const handleImagePreview = (e, setPreview, setImage) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreview(reader.result);
      setImage(file);
    };
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const updatedBlog = new FormData();
    updatedBlog.append("title", title);
    updatedBlog.append("intro", intro);
    updatedBlog.append("category", category);
    updatedBlog.append("published", published);
    updatedBlog.append("mainImage", mainImage);
    updatedBlog.append("paraOneTitle", paraOneTitle || "");
    updatedBlog.append("paraOneDescription", paraOneDescription || "");
    if (paraOneImage) updatedBlog.append("paraOneImage", paraOneImage);
    updatedBlog.append("paraTwoTitle", paraTwoTitle || "");
    updatedBlog.append("paraTwoDescription", paraTwoDescription || "");
    if (paraTwoImage) updatedBlog.append("paraTwoImage", paraTwoImage);
    updatedBlog.append("paraThreeTitle", paraThreeTitle || "");
    updatedBlog.append("paraThreeDescription", paraThreeDescription || "");
    if (paraThreeImage) updatedBlog.append("paraThreeImage", paraThreeImage);

    try {
      const { data } = await axios.put(
        `http://localhost:8000/api/v1/blog/update/${id}`,
        updatedBlog,
        { withCredentials: true }
      );
      toast.success(data.message);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return (
      <div className="page">
        <div className="wrap" style={{ padding: "100px 24px", textAlign: "center" }}>
          <p>Loading blog...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="wrap" style={{ padding: "40px 24px" }}>
        {/* Header */}
        <div style={{ marginBottom: "28px" }}>
          <Link to="/dashboard" className="link-arrow" style={{ marginBottom: "16px", display: "inline-block" }}>
            ← Back to Dashboard
          </Link>
          <h1 style={{ fontSize: "2rem" }}>Update Blog</h1>
        </div>

        <div className="create-grid">
          {/* Main Form */}
          <form onSubmit={handleUpdate}>
            <div className="panel">
              <h2>Blog Details</h2>

              <div className="field">
                <label>Title</label>
                <input
                  type="text"
                  placeholder="Enter your blog title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="row2">
                <div className="field">
                  <label>Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    required
                  >
                    <option value="">Select category</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Technology">Technology</option>
                    <option value="Sports">Sports</option>
                    <option value="Travel">Travel</option>
                    <option value="Business">Business</option>
                    <option value="Economy">Economy</option>
                  </select>
                </div>
                <div className="field">
                  <label>Publish Status</label>
                  <select
                    value={published}
                    onChange={(e) => setPublished(e.target.value === "true")}
                  >
                    <option value={true}>Published</option>
                    <option value={false}>Draft</option>
                  </select>
                </div>
              </div>

              <div className="field">
                <label>Introduction</label>
                <textarea
                  rows="6"
                  placeholder="Write a compelling introduction..."
                  value={intro}
                  onChange={(e) => setIntro(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* Main Image */}
            <div className="panel" style={{ marginTop: "24px" }}>
              <h2>Cover Image</h2>
              {(mainImagePreview || mainImage) && (
                <img
                  src={mainImagePreview || mainImage}
                  alt="Cover"
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    marginBottom: "12px",
                  }}
                />
              )}
              <label className="upload">
                <span className="ic"><ImageIcon size={18} /></span>
                <span>Change cover image</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImagePreview(e, setMainImagePreview, setMainImage)
                  }
                />
              </label>
            </div>

            {/* Section 1 */}
            <div className="para-block" style={{ marginTop: "24px" }}>
              <h4>Section 1</h4>
              <div className="field">
                <label>Section Title</label>
                <input
                  type="text"
                  placeholder="Section title..."
                  value={paraOneTitle}
                  onChange={(e) => setParaOneTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Section Content</label>
                <textarea
                  rows="4"
                  placeholder="Section content..."
                  value={paraOneDescription}
                  onChange={(e) => setParaOneDescription(e.target.value)}
                />
              </div>
              {(paraOneImagePreview || paraOneImage) && (
                <img
                  src={paraOneImagePreview || paraOneImage}
                  alt=""
                  style={{ height: "100px", borderRadius: "8px", marginBottom: "10px" }}
                />
              )}
              <label className="upload">
                <span className="ic"><ImageIcon size={18} /></span>
                <span>Change section image</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImagePreview(e, setParaOneImagePreview, setParaOneImage)
                  }
                />
              </label>
            </div>

            {/* Section 2 */}
            <div className="para-block" style={{ marginTop: "16px" }}>
              <h4>Section 2</h4>
              <div className="field">
                <label>Section Title</label>
                <input
                  type="text"
                  placeholder="Section title..."
                  value={paraTwoTitle}
                  onChange={(e) => setParaTwoTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Section Content</label>
                <textarea
                  rows="4"
                  placeholder="Section content..."
                  value={paraTwoDescription}
                  onChange={(e) => setParaTwoDescription(e.target.value)}
                />
              </div>
              {(paraTwoImagePreview || paraTwoImage) && (
                <img
                  src={paraTwoImagePreview || paraTwoImage}
                  alt=""
                  style={{ height: "100px", borderRadius: "8px", marginBottom: "10px" }}
                />
              )}
              <label className="upload">
                <span className="ic"><ImageIcon size={18} /></span>
                <span>Change section image</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImagePreview(e, setParaTwoImagePreview, setParaTwoImage)
                  }
                />
              </label>
            </div>

            {/* Section 3 */}
            <div className="para-block" style={{ marginTop: "16px" }}>
              <h4>Section 3</h4>
              <div className="field">
                <label>Section Title</label>
                <input
                  type="text"
                  placeholder="Section title..."
                  value={paraThreeTitle}
                  onChange={(e) => setParaThreeTitle(e.target.value)}
                />
              </div>
              <div className="field">
                <label>Section Content</label>
                <textarea
                  rows="4"
                  placeholder="Section content..."
                  value={paraThreeDescription}
                  onChange={(e) => setParaThreeDescription(e.target.value)}
                />
              </div>
              {(paraThreeImagePreview || paraThreeImage) && (
                <img
                  src={paraThreeImagePreview || paraThreeImage}
                  alt=""
                  style={{ height: "100px", borderRadius: "8px", marginBottom: "10px" }}
                />
              )}
              <label className="upload">
                <span className="ic"><ImageIcon size={18} /></span>
                <span>Change section image</span>
                <input
                  type="file"
                  hidden
                  onChange={(e) =>
                    handleImagePreview(e, setParaThreeImagePreview, setParaThreeImage)
                  }
                />
              </label>
            </div>

            <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
              <Button
                variant="primary"
                type="submit"
                style={{ flex: 1, height: "48px" }}
              >
                Update Blog
              </Button>
              <Link to="/dashboard" className="btn" style={{ height: "48px" }}>
                Cancel
              </Link>
            </div>
          </form>

          {/* Sidebar */}
          <div>
            <div className="panel">
              <h2>Status</h2>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "12px" }}>
                <span className={`status ${published ? "pub" : "draft"}`}>
                  {published ? "Published" : "Draft"}
                </span>
                <span style={{ color: "var(--ink-3)", fontSize: "0.85rem" }}>
                  Last updated: {new Date().toLocaleDateString()}
                </span>
              </div>
            </div>

            <div className="panel" style={{ marginTop: "16px" }}>
              <h2>Quick Actions</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "12px" }}>
                <Link to={`/blog/${id}`} className="btn" style={{ width: "100%", justifyContent: "flex-start", gap: "8px" }}>
                  <EyeIcon size={16} /> Preview Blog
                </Link>
                <Button style={{ width: "100%", justifyContent: "flex-start", gap: "8px" }}>
                  <CopyIcon size={16} /> Duplicate
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateBlog;
