import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

const handleAdminLogin = async (e) => {
  e.preventDefault();
  setError("");

  if (!email || !password) {
    setError("Please enter admin email and password.");
    return;
  }

  try {
    const res = await axios.post(
      `${process.env.REACT_APP_API_URL}/api/auth/admin-login`,
      {
        email: email.trim().toLowerCase(),
        password,
      }
    );

    // Save JWT token
    localStorage.setItem("token", res.data.token);

    // Save logged-in admin
    localStorage.setItem(
      "currentUser",
      JSON.stringify(res.data.admin)
    );

    // Success Popup
    await Swal.fire({
      icon: "success",
      title: "Admin Login Successful!",
      text: `Welcome back, ${res.data.admin.name}!`,
      confirmButtonColor: "#6d28d9",
      timer: 1500,
      showConfirmButton: false,
    });

    // Open Admin Dashboard
    navigate("/admin-dashboard");

  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Admin login failed."
    );
  }
};

  return (
    <div className="auth-page admin-theme">
      <div className="auth-shell">

        {/* LEFT SECTION */}

        <div className="auth-visual">

          <div className="brand">

            <div className="brand-logo">
              🛡️
            </div>

            <h2>
              Secure<span>Access</span>
            </h2>

            <p>Administrator Portal</p>

          </div>

          <div className="visual-content">

            <h1>
              Powerful control starts here.
            </h1>

            <p>
              Access the administration panel and manage
              users, accounts and system activities.
            </p>

            <div className="feature-list">

              <div className="feature-item">
                <div className="feature-icon">👥</div>
                <span>Manage Users</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">📊</div>
                <span>Admin Dashboard</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <span>Protected Access</span>
              </div>

            </div>

          </div>

        </div>

        {/* RIGHT SECTION */}

        <div className="auth-form-section">

          <div className="auth-card">

            <div className="auth-header">

              <div className="auth-icon">
                🛡️
              </div>

              <h1>Admin Login</h1>

              <p>
                Authorized personnel only
              </p>

            </div>

            <form onSubmit={handleAdminLogin}>

              <div className="form-group">

                <label>Admin Email</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter admin email"
                />

              </div>

              <div className="form-group">

                <label>Password</label>

                <div className="password-wrapper">

                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowPassword(!showPassword)
                    }
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>

                </div>

              </div>

              <div className="form-options">

                <label className="remember">
                  <input type="checkbox" />
                  Remember me
                </label>

                <a href="#forgot" className="forgot-link">
                  Forgot password?
                </a>

              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="primary-btn"
              >
                🛡️ Login as Admin
              </button>

            </form>

            <div className="divider">
              <span>OR</span>
            </div>

            <p className="switch-login">
              <Link to="/user-login">
                👤 Login as User
              </Link>
            </p>

            <p className="auth-footer">
              <Link to="/">
                ← Back to Login
              </Link>
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;