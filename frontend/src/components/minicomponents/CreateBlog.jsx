import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import { ImageIcon } from "../ui/Icons";

const CreateBlog = () => {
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

  const handleImagePreview = (e, setPreview, setImage) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setPreview(reader.result);
      setImage(file);
    };
  };

  const handleBlog = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("title", title);
    formData.append("intro", intro);
    formData.append("mainImage", mainImage);
    formData.append("category", category);
    formData.append("published", published);

    if (paraOneTitle) formData.append("paraOneTitle", paraOneTitle);
    if (paraOneDescription) formData.append("paraOneDescription", paraOneDescription);
    if (paraOneImage) formData.append("paraOneImage", paraOneImage);
    if (paraTwoTitle) formData.append("paraTwoTitle", paraTwoTitle);
    if (paraTwoDescription) formData.append("paraTwoDescription", paraTwoDescription);
    if (paraTwoImage) formData.append("paraTwoImage", paraTwoImage);
    if (paraThreeTitle) formData.append("paraThreeTitle", paraThreeTitle);
    if (paraThreeDescription) formData.append("paraThreeDescription", paraThreeDescription);
    if (paraThreeImage) formData.append("paraThreeImage", paraThreeImage);

    try {
      const { data } = await axios.post(
        "http://localhost:8000/api/v1/blog/post",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      // Reset form
      setTitle("");
      setIntro("");
      setCategory("");
      setMainImage("");
      setMainImagePreview("");
      setParaOneTitle("");
      setParaOneDescription("");
      setParaOneImage("");
      setParaOneImagePreview("");
      setParaTwoTitle("");
      setParaTwoDescription("");
      setParaTwoImage("");
      setParaTwoImagePreview("");
      setParaThreeTitle("");
      setParaThreeDescription("");
      setParaThreeImage("");
      setParaThreeImagePreview("");
      toast.success(data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create blog");
    }
  };

  return (
    <>
      <div className="dash-top">
        <h1>Create Blog</h1>
      </div>

      <div className="create-grid">
        {/* Main Form */}
        <form onSubmit={handleBlog}>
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
                  <option value={true}>Publish now</option>
                  <option value={false}>Save as draft</option>
                </select>
              </div>
            </div>

            <div className="field">
              <label>Introduction</label>
              <textarea
                rows="6"
                placeholder="Write a compelling introduction (at least 250 characters)..."
                value={intro}
                onChange={(e) => setIntro(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Main Image */}
          <div className="panel" style={{ marginTop: "24px" }}>
            <h2>Cover Image</h2>
            <label className="upload">
              <span className="ic"><ImageIcon size={18} /></span>
              <span>
                <b style={{ color: "var(--ink)" }}>
                  {mainImagePreview ? "Image selected" : "Upload cover image"}
                </b>
                <br />
                PNG or JPG, recommended 1200x630
              </span>
              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleImagePreview(e, setMainImagePreview, setMainImage)
                }
              />
            </label>
            {mainImagePreview && (
              <img
                src={mainImagePreview}
                alt="Preview"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  borderRadius: "12px",
                  marginTop: "12px",
                }}
              />
            )}
          </div>

          {/* Paragraph Sections */}
          {[1, 2, 3].map((num) => {
            const titleState = num === 1 ? paraOneTitle : num === 2 ? paraTwoTitle : paraThreeTitle;
            const setTitleState = num === 1 ? setParaOneTitle : num === 2 ? setParaTwoTitle : setParaThreeTitle;
            const descState = num === 1 ? paraOneDescription : num === 2 ? paraTwoDescription : paraThreeDescription;
            const setDescState = num === 1 ? setParaOneDescription : num === 2 ? setParaTwoDescription : setParaThreeDescription;
            const previewState = num === 1 ? paraOneImagePreview : num === 2 ? paraTwoImagePreview : paraThreeImagePreview;
            const setPreviewState = num === 1 ? setParaOneImagePreview : num === 2 ? setParaTwoImagePreview : setParaThreeImagePreview;
            const setImageState = num === 1 ? setParaOneImage : num === 2 ? setParaTwoImage : setParaThreeImage;

            return (
              <div className="para-block" key={num} style={{ marginTop: "16px" }}>
                <h4>Section {num} (Optional)</h4>
                <div className="field">
                  <label>Section Title</label>
                  <input
                    type="text"
                    placeholder={`Section ${num} title...`}
                    value={titleState}
                    onChange={(e) => setTitleState(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label>Section Content</label>
                  <textarea
                    rows="4"
                    placeholder={`Section ${num} content...`}
                    value={descState}
                    onChange={(e) => setDescState(e.target.value)}
                  />
                </div>
                <label className="upload">
                  <span className="ic"><ImageIcon size={18} /></span>
                  <span>
                    {previewState ? "Image selected" : "Add section image"}
                  </span>
                  <input
                    type="file"
                    hidden
                    onChange={(e) =>
                      handleImagePreview(e, setPreviewState, setImageState)
                    }
                  />
                </label>
                {previewState && (
                  <img
                    src={previewState}
                    alt=""
                    style={{
                      height: "100px",
                      borderRadius: "8px",
                      marginTop: "10px",
                    }}
                  />
                )}
              </div>
            );
          })}

          <Button
            variant="primary"
            type="submit"
            style={{ width: "100%", height: "48px", marginTop: "24px" }}
          >
            {published ? "Publish Blog" : "Save Draft"}
          </Button>
        </form>

        {/* Sidebar Tips */}
        <div>
          <div className="panel">
            <h2>Tips</h2>
            <ul
              style={{
                color: "var(--ink-2)",
                fontSize: "0.9rem",
                paddingLeft: "20px",
              }}
            >
              <li style={{ marginBottom: "10px" }}>
                Write a clear, engaging title that captures attention
              </li>
              <li style={{ marginBottom: "10px" }}>
                Introduction should be at least 250 characters
              </li>
              <li style={{ marginBottom: "10px" }}>
                Use high-quality images (1200x630 recommended)
              </li>
              <li style={{ marginBottom: "10px" }}>
                Break content into sections for better readability
              </li>
              <li>Save as draft if you need more time to finish</li>
            </ul>
          </div>

          <div className="panel" style={{ marginTop: "16px" }}>
            <h2>Categories</h2>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["Lifestyle", "Technology", "Sports", "Travel", "Business", "Economy"].map(
                (cat) => (
                  <span key={cat} className="chip">
                    {cat}
                  </span>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateBlog;
