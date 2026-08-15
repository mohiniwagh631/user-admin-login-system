import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";


function UserLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    // Basic validation
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        {
          email: email.trim().toLowerCase(),
          password,
        }
      );

      // Save JWT token
      localStorage.setItem("token", res.data.token);

      // Save logged-in user
      localStorage.setItem(
        "currentUser",
        JSON.stringify(res.data.user)
      );

      // Success Popup
      await Swal.fire({
        icon: "success",
        title: "Login Successful!",
        text: `Welcome back, ${res.data.user.name}!`,
        confirmButtonColor: "#16a34a",
        timer: 1500,
        showConfirmButton: false,
      });

      // Redirect to Dashboard
      navigate("/user-dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please try again."
      );
    }
  };

  return (
    <div className="auth-page user-theme">
      <div className="auth-shell">

        {/* LEFT SECTION */}

        <div className="auth-visual">
          <div className="brand">
            <div className="brand-logo">👤</div>

            <h2>
              Secure<span>Access</span>
            </h2>

            <p>User Authentication</p>
          </div>

          <div className="visual-content">
            <h1>Welcome back.</h1>

            <p>
              Login to access your personalized workspace
              and manage your account.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">🔐</div>
                <span>Secure Login</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <span>Fast Access</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">👤</div>
                <span>Personal Workspace</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SECTION */}

        <div className="auth-form-section">
          <div className="auth-card">

            <div className="auth-header">
              <div className="auth-icon">👤</div>

              <h1>User Login</h1>

              <p>Login to your user account</p>
            </div>

            <form onSubmit={handleLogin}>

              {/* EMAIL */}

              <div className="form-group">
                <label htmlFor="user-email">
                  Email Address
                </label>

                <input
                  id="user-email"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Enter your email"
                  autoComplete="email"
                />
              </div>

              {/* PASSWORD */}

              <div className="form-group">
                <label htmlFor="user-password">
                  Password
                </label>

                <div className="password-wrapper">
                  <input
                    id="user-password"
                    type={
                      showPassword ? "text" : "password"
                    }
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                    placeholder="Enter your password"
                    autoComplete="current-password"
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

              {/* ERROR MESSAGE */}

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                className="primary-btn"
              >
                Login as User
              </button>

            </form>

            <p className="auth-footer">
              New user?{" "}
              <Link to="/register">
                Create Account
              </Link>
            </p>

            <div className="switch-login">
              <Link to="/admin-login">
                Login as Admin
              </Link>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}

export default UserLogin;