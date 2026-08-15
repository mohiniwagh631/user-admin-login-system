import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function UserDashboard() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("currentUser")) || {};

  const [showEdit, setShowEdit] = useState(false);

  const [editData, setEditData] = useState({
    name: user.name || "",
    email: user.email || "",
  });

  const avatarLetter = user.name
    ? user.name.charAt(0).toUpperCase()
    : "U";

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  const handleUpdateProfile = async () => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/auth/profile/${user._id}`,
        editData
      );

      localStorage.setItem(
        "currentUser",
        JSON.stringify(res.data.user)
      );

      alert("Profile updated successfully!");

      setShowEdit(false);

      window.location.reload();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="user-dashboard">
      {/* Sidebar */}

      <aside className="user-sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">🔐</div>

          <div>
            <h2>SecureAccess</h2>
            <p>User Portal</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <Link to="/user-dashboard" className="nav-item active">
            📊 Dashboard
          </Link>

          <button
            className="nav-item"
            onClick={() => setShowEdit(true)}
          >
            👤 My Profile
          </button>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main */}

      <main className="user-main">
        <header className="user-header">
          <div>
            <p className="header-label">USER DASHBOARD</p>

            <h1>Welcome back, {user.name || "User"}! 👋</h1>

            <p>Manage your profile and account.</p>
          </div>
        </header>

        {/* Profile Card */}

        <section className="profile-summary">
          <div className="profile-avatar-large">
            {avatarLetter}
          </div>

          <div className="profile-info-main">
            <h2>{user.name}</h2>

            <p>{user.email}</p>

            <div className="profile-badges">
              <span className="role-badge">
                {user.role || "User"}
              </span>

              <span className="status-badge">
                {user.status || "active"}
              </span>
            </div>
          </div>

          <button
            className="edit-btn"
            onClick={() => setShowEdit(true)}
          >
            ✏️ Edit Profile
          </button>
        </section>

        {/* Cards */}

        <section className="info-grid">
          <div className="info-card">
            <h4>Account Status</h4>

            <p className="active-text">
              🟢 {user.status || "Active"}
            </p>
          </div>

          <div className="info-card">
            <h4>Member Since</h4>

            <p>
              {user.createdAt
                ? new Date(user.createdAt).toLocaleString(
                    "default",
                    {
                      month: "long",
                      year: "numeric",
                    }
                  )
                : "August 2026"}
            </p>
          </div>
        </section>

        {/* Recent Activity */}

        <section className="activity-card">
          <h3>Recent Activity</h3>

          <ul>
            <li>🔐 Logged into account</li>
            <li>👤 Profile created</li>
            <li>🛡️ Account is secure</li>
          </ul>
        </section>
      </main>

      {/* Edit Modal */}

      {showEdit && (
        <div className="modal-overlay">
          <div className="profile-modal">
            <div className="modal-avatar">
              {avatarLetter}
            </div>

            <h2>Update Profile</h2>

            <label>Full Name</label>

            <input
              type="text"
              value={editData.name}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  name: e.target.value,
                })
              }
            />

            <label>Email</label>

            <input
              type="email"
              value={editData.email}
              onChange={(e) =>
                setEditData({
                  ...editData,
                  email: e.target.value,
                })
              }
            />

            <div className="modal-buttons">
              <button
                className="save-btn"
                onClick={handleUpdateProfile}
              >
                Save
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowEdit(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserDashboard;