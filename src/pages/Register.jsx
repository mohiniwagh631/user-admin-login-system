import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

function Register() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const getPasswordStrength = () => {
    const password = formData.password;

    if (!password) return "";
    if (password.length < 6) return "Weak";

    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      return "Strong";
    }

    return "Medium";
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required";
    } else if (formData.name.trim().length < 3) {
      newErrors.name = "Name must be at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setErrors({});

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/register`,
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }
      );

      // Success Popup
      await Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: "Your account has been created successfully.",
        confirmButtonColor: "#16a34a",
      });

      // Clear Form
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

      // Redirect to Login
      navigate("/user-login");
    } catch (error) {
      setErrors({
        email:
          error.response?.data?.message ||
          "Registration failed. Please try again.",
      });
    }
  };

  const passwordStrength = getPasswordStrength();

  return (
    <div className="auth-page register-theme">
      <div className="auth-shell">

        {/* Left Side */}

        <div className="auth-visual">
          <div className="brand">
            <div className="brand-logo">✨</div>

            <h2>
              Secure<span>Access</span>
            </h2>

            <p>Create your account</p>
          </div>

          <div className="visual-content">
            <h1>Start your secure journey.</h1>

            <p>
              Create your account and get access to your personalized workspace.
            </p>

            <div className="feature-list">
              <div className="feature-item">
                <div className="feature-icon">⚡</div>
                <span>Quick Registration</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">🔒</div>
                <span>Secure Account</span>
              </div>

              <div className="feature-item">
                <div className="feature-icon">👤</div>
                <span>Personal Profile</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side */}

        <div className="auth-form-section">
          <div className="auth-card">

            <div className="auth-header">
              <div className="auth-icon">✨</div>

              <h1>Create Account</h1>

              <p>Register to get started</p>
            </div>

            <form onSubmit={handleSubmit}>

              {/* Name */}

              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <span className="error-message">{errors.name}</span>
                )}
              </div>

              {/* Email */}

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <span className="error-message">{errors.email}</span>
                )}
              </div>

              {/* Password */}

              <div className="form-group">
                <label>Password</label>

                <div className="password-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {formData.password && (
                  <div className="password-strength">
                    Password strength:{" "}
                    <strong className={passwordStrength.toLowerCase()}>
                      {passwordStrength}
                    </strong>
                  </div>
                )}

                {errors.password && (
                  <span className="error-message">{errors.password}</span>
                )}
              </div>

              {/* Confirm Password */}

              <div className="form-group">
                <label>Confirm Password</label>

                <div className="password-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                  >
                    {showConfirmPassword ? "Hide" : "Show"}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <span className="error-message">
                    {errors.confirmPassword}
                  </span>
                )}
              </div>

              {/* Submit */}

              <button type="submit" className="primary-btn">
                Create Account
              </button>

            </form>

            <p className="auth-footer">
              Already have an account?{" "}
              <Link to="/user-login">Login</Link>
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Register;