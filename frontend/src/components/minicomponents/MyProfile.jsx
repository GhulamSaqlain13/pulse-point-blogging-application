import React, { useContext } from "react";
import { Context } from "../../main";
import Button from "../ui/Button";

const MyProfile = () => {
  const { user } = useContext(Context);

  return (
    <>
      <div className="dash-top">
        <h1>My Profile</h1>
        <Button>Edit Profile</Button>
      </div>

      <div className="profile-layout">
        {/* Profile Card */}
        <div className="panel profile-card">
          <img
            src={user?.avatar?.url || "/placeholder-avatar.jpg"}
            alt={user?.name}
          />
          <h3 style={{ marginTop: "10px" }}>{user?.name}</h3>
          <p style={{ color: "var(--ink-3)", fontSize: "0.9rem" }}>
            {user?.role}
          </p>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "20px",
              marginTop: "20px",
              fontSize: "0.85rem",
              color: "var(--ink-2)",
            }}
          >
            <div>
              <strong style={{ display: "block", color: "var(--ink)" }}>
                12
              </strong>
              Posts
            </div>
            <div>
              <strong style={{ display: "block", color: "var(--ink)" }}>
                1.2k
              </strong>
              Readers
            </div>
          </div>
        </div>

        {/* Profile Details */}
        <div className="panel">
          <h2>Account Details</h2>
          <dl className="dl">
            <dt>Full Name</dt>
            <dd>{user?.name}</dd>

            <dt>Email</dt>
            <dd>{user?.email}</dd>

            <dt>Phone</dt>
            <dd>{user?.phone || "Not provided"}</dd>

            <dt>Role</dt>
            <dd>{user?.role}</dd>

            <dt>Education</dt>
            <dd>{user?.education || "Not provided"}</dd>

            <dt>Member Since</dt>
            <dd>
              {user?.createdOn
                ? new Date(user.createdOn).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })
                : "N/A"}
            </dd>
          </dl>
        </div>
      </div>

      {/* Account Settings */}
      <div className="panel" style={{ marginTop: "24px" }}>
        <h2>Account Settings</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "16px",
            marginTop: "16px",
          }}
        >
          <div className="field">
            <label>Display Name</label>
            <input type="text" defaultValue={user?.name} />
          </div>
          <div className="field">
            <label>Email Address</label>
            <input type="email" defaultValue={user?.email} />
          </div>
          <div className="field">
            <label>Phone Number</label>
            <input type="text" defaultValue={user?.phone} />
          </div>
          <div className="field">
            <label>Education</label>
            <select defaultValue={user?.education}>
              <option value="">Select education</option>
              <option value="Matric">Matric</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Graduation">Graduation</option>
              <option value="Masters">Masters</option>
              <option value="PhD">PhD</option>
            </select>
          </div>
        </div>
        <div style={{ marginTop: "20px" }}>
          <Button variant="primary">Save Changes</Button>
        </div>
      </div>
    </>
  );
};

export default MyProfile;
