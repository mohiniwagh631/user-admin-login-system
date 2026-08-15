import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="auth-page">
      <div className="auth-shell">

        {/* LEFT SIDE */}

        <div className="auth-visual">
          <div className="brand">
            <div className="brand-logo">🔐</div>

            <h2>
              Secure<span>Access</span>
            </h2>

            <p>User & Admin Management System</p>
          </div>

          <div className="visual-content">
            <h1>Welcome to your secure workspace.</h1>

            <p>
              Choose your portal to securely access your account and manage
              your activities with role-based authentication.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">🔒</div>
                <span>Secure Authentication</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">🛡️</div>
                <span>Role-Based Access</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">📊</div>
                <span>Protected Dashboard</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div className="auth-form-section">
          <div className="auth-card role-card">

            <div className="auth-header">
              <div className="auth-icon">🚪</div>

              <h1>Choose Your Portal</h1>

              <p>Select how you want to access the system.</p>
            </div>

            <Link to="/user-login" className="portal-card">
              <div className="portal-icon">👤</div>

              <div className="portal-text">
                <h3>User Portal</h3>
                <p>Login to your personal dashboard</p>
              </div>

              <span className="portal-arrow">→</span>
            </Link>

            <Link to="/admin-login" className="portal-card admin-portal-card">
              <div className="portal-icon">🛡️</div>

              <div className="portal-text">
                <h3>Admin Portal</h3>
                <p>Manage users and system settings</p>
              </div>

              <span className="portal-arrow">→</span>
            </Link>

            <p className="auth-footer">
              Secure role-based authentication
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;