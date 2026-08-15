import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminDashboard() {
  const navigate = useNavigate();

  const admin =
    JSON.parse(localStorage.getItem("currentUser")) || {};

  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/users`
      );
      setUsers(res.data);
    } catch (err) {
      console.log("Error fetching users:", err);
    }
  };
  const toggleStatus = async (id) => {
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/users/${id}/status`
      );
      fetchUsers();
    } catch (err) {
      console.log(err);
    }
  };
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()) ||
    user.email.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    navigate("/");
  };

  return (
    <div className="admin-dashboard">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="sidebar-logo">
          <div className="logo-icon">
            <span>🛡️</span>
          </div>

          <div className="logo-text">
            <h2>SecureAccess</h2>
            <p>Admin Portal</p>
          </div>
        </div>

        <nav className="admin-nav">
          <button className="active">📊 Dashboard</button>

        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          🚪 Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Header */}
        <header className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back, {admin.name || "Administrator"}</p>
          </div>

          <div className="admin-avatar">🛡️</div>
        </header>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card purple">
            <h2>{users.length}</h2>
            <p>Total Users</p>
          </div>

          <div className="stat-card blue">
            <h2>
              {users.filter((user) => user.status === "active").length}
            </h2>
            <p>Active Users</p>
          </div>

          <div className="stat-card green">
            <h2>12</h2>
            <p>New Today</p>
          </div>

          <div className="stat-card orange">
            <h2>5</h2>
            <p>Pending Requests</p>
          </div>
        </section>



        {/* Recent Activity */}
        <section className="admin-section">
          <h3>Recent Activity</h3>

          <div className="activity-list">
            <div className="activity-item">
              👤 New users are being registered.
            </div>

            <div className="activity-item">
              🔒 Admin logged into the system.
            </div>

            <div className="activity-item">
              📊 Dashboard viewed.
            </div>

            <div className="activity-item">
              ⚡ System running normally.
            </div>
          </div>
        </section>
        <div className="search-box">
          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        {/* Registered Users Table */}
        <section className="admin-section">
          <h3>Registered Users</h3>

          <div className="users-table-wrapper">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  filteredUsers.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>{user.status}</td>
                      <td>
                        <div className="action-buttons">

                          <button
                            className="view-btn"
                            onClick={() => setSelectedUser(user)}
                          >
                            👁 View
                          </button>

                          <button
                            className={
                              user.status === "active"
                                ? "deactivate-btn"
                                : "activate-btn"
                            }
                            onClick={() => toggleStatus(user._id)}
                          >
                            {user.status === "active"
                              ? "Deactivate"
                              : "Activate"}
                          </button>

                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" style={{ textAlign: "center" }}>
                      No users found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
        {selectedUser && (
          <div className="modal-overlay">
            <div className="modal-box">

              <h2>User Details</h2>

              <p><strong>Name:</strong> {selectedUser.name}</p>

              <p><strong>Email:</strong> {selectedUser.email}</p>

              <p><strong>Role:</strong> {selectedUser.role}</p>

              <p><strong>Status:</strong> {selectedUser.status}</p>

              <p>
                <strong>Created:</strong>{" "}
                {new Date(selectedUser.createdAt).toLocaleDateString()}
              </p>

              <button
                className="close-btn"
                onClick={() => setSelectedUser(null)}
              >
                Close
              </button>

            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;