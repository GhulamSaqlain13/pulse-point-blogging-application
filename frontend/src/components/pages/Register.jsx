import React, { useContext, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Context } from "../../main";
import axios from "axios";
import toast from "react-hot-toast";
import Button from "../ui/Button";
import Logo from "../ui/Logo";
import { UploadIcon } from "../ui/Icons";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Reader");
  const [education, setEducation] = useState("");
  const [avatar, setAvatar] = useState("");
  const [avatarPreview, setAvatarPreview] = useState("");

  const { isAuthenticated } = useContext(Context);
  const navigate = useNavigate();

  const changeAvatarHandler = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setAvatarPreview(reader.result);
      setAvatar(file);
    };
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("password", password);
    formData.append("role", role);
    formData.append("education", education);
    formData.append("avatar", avatar);

    try {
      const { data } = await axios.post(
        "http://localhost:8000/api/v1/user/register",
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );
      toast.success(data.message);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Registration failed");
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
            src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800"
            alt="Join Pulse Point"
          />
          <blockquote>
            "Start writing. Someone out there needs to read exactly what you
            know."
            <cite>— Join the Pulse Point community</cite>
          </blockquote>
        </div>

        {/* Form Side */}
        <div className="auth-form">
          <form onSubmit={handleRegister}>
            <div style={{ marginBottom: "24px" }}>
              <Logo />
            </div>
            <h1>Create account</h1>
            <p className="sub">Read as a Reader, or publish as an Author.</p>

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

            <div className="row2">
              <div className="field">
                <label>Full name</label>
                <input
                  type="text"
                  placeholder="Jane Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label>Phone</label>
                <input
                  type="text"
                  placeholder="0300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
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

            <div className="row2">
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
              <div className="field">
                <label>Education</label>
                <select
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                >
                  <option value="">Select education</option>
                  <option value="Matric">Matric</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Graduation">Graduation</option>
                  <option value="Masters">Masters</option>
                  <option value="PhD">PhD</option>
                </select>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <label className="upload" style={{ flex: 1, marginBottom: 0 }}>
                <span className="ic"><UploadIcon size={18} /></span>
                <span>
                  <b style={{ color: "var(--ink)" }}>
                    {avatarPreview ? "Avatar selected" : "Upload avatar"}
                  </b>
                  <br />
                  PNG or JPG, up to 2MB
                </span>
                <input type="file" hidden onChange={changeAvatarHandler} />
              </label>

              {avatarPreview && (
                <img
                  src={avatarPreview}
                  alt="Preview"
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "3px solid var(--accent)",
                  }}
                />
              )}
            </div>

            <Button
              variant="primary"
              type="submit"
              style={{ width: "100%", height: "48px", marginTop: "18px" }}
            >
              Create account
            </Button>

            <p className="auth-switch">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
