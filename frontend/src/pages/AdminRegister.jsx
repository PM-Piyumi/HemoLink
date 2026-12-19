
import React, { useState } from "react";
import "./AdminRegister.css";

function AdminRegister() {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    confirmPassword: "",
    adminId: "",
    role: "",
    department: "",
    authorizationCode: "",
    consent: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const getPasswordStrength = () => {
    const password = formData.password;

    if (!password) return 0;

    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must contain at least 8 characters!");
      return;
    }

    if (getPasswordStrength() < 3) {
      alert("Please create a stronger password!");
      return;
    }

    if (!formData.consent) {
      alert("Please confirm the security declaration!");
      return;
    }

    alert(
      "Admin registration form completed! Backend verification is required."
    );
  };

  const strength = getPasswordStrength();

  return (
    <div className="admin-register-page">

      <div className="admin-register-container">

        {/* Header */}
        <div className="admin-header">

          <div className="admin-logo">
            <span className="admin-logo-icon">🩸</span>
            <h1>Hemo<span>Link</span></h1>
          </div>

          <div className="admin-security-badge">
            <span>🛡️</span>
            Secure Admin Portal
          </div>

          <h2>Create Admin Account</h2>

          <p>
            Manage the HemoLink platform and help save lives.
          </p>

          <div className="admin-header-line"></div>

        </div>

        <form onSubmit={handleSubmit}>

          {/* Personal Information */}
          <div className="admin-section-heading">
            <span className="admin-section-icon">👤</span>
            <div>
              <h3>Personal Information</h3>
              <p>Enter your personal details</p>
            </div>
          </div>

          <div className="admin-form-grid">

            <div className="admin-input full">
              <label>Full Name *</label>
              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-input">
              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-input">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="phone"
                placeholder="07XXXXXXXX"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Account Information */}
          <div className="admin-section-heading">
            <span className="admin-section-icon">🔐</span>
            <div>
              <h3>Account Information</h3>
              <p>Create your administrator login details</p>
            </div>
          </div>

          <div className="admin-form-grid">

            <div className="admin-input full">
              <label>Username *</label>
              <input
                type="text"
                name="username"
                placeholder="Create an admin username"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-input">
              <label>Password *</label>

              <div className="admin-password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  placeholder="Minimum 8 characters"
                  value={formData.password}
                  onChange={handleChange}
                  minLength="8"
                  required
                />

                <button
                  type="button"
                  className="admin-eye-button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>

              {formData.password && (
                <div className="admin-strength">

                  <div className="admin-strength-bars">
                    {[1, 2, 3, 4].map((item) => (
                      <span
                        key={item}
                        className={
                          item <= strength
                            ? `strength-active strength-${strength}`
                            : ""
                        }
                      ></span>
                    ))}
                  </div>

                  <small>
                    {strength <= 1
                      ? "Weak Password"
                      : strength === 2
                      ? "Fair Password"
                      : strength === 3
                      ? "Good Password"
                      : "Strong Password"}
                  </small>

                </div>
              )}

            </div>

            <div className="admin-input">
              <label>Confirm Password *</label>

              <div className="admin-password-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm your password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />

                <button
                  type="button"
                  className="admin-eye-button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? "Hide" : "Show"}
                </button>
              </div>

            </div>

          </div>

          {/* Admin Information */}
          <div className="admin-section-heading">
            <span className="admin-section-icon">🛡️</span>
            <div>
              <h3>Administrator Information</h3>
              <p>Provide your authorized admin details</p>
            </div>
          </div>

          <div className="admin-form-grid">

            <div className="admin-input">
              <label>Admin ID *</label>
              <input
                type="text"
                name="adminId"
                placeholder="Enter assigned Admin ID"
                value={formData.adminId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-input">
              <label>Admin Role *</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                required
              >
                <option value="">Select Admin Role</option>
                <option value="Super Admin">Super Admin</option>
                <option value="System Administrator">
                  System Administrator
                </option>
                <option value="User Manager">User Manager</option>
              </select>
            </div>

            <div className="admin-input full">
              <label>Department *</label>
              <input
                type="text"
                name="department"
                placeholder="Enter your department"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

            <div className="admin-input full">
              <label>Admin Authorization Code *</label>
              <input
                type="password"
                name="authorizationCode"
                placeholder="Enter your authorized invitation code"
                value={formData.authorizationCode}
                onChange={handleChange}
                required
              />
              <small className="admin-field-note">
                This code must be issued by an authorized system administrator.
              </small>
            </div>

          </div>

          {/* Security Declaration */}
          <div className="admin-security-box">

            <div className="admin-security-title">
              <span>🔒</span>
              Security Declaration
            </div>

            <label className="admin-consent">
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
              />

              <span>
                I confirm that the information provided is accurate
                and I am authorized to request an administrator account.
              </span>
            </label>

          </div>

          {/* Submit */}
          <button type="submit" className="admin-submit">
            Create Admin Account →
          </button>

          <p className="admin-login-link">
            Already have an account?
            <a href="/login"> Log In</a>
          </p>

          <div className="admin-footer">
            🛡️ HemoLink Secure Administration Portal
          </div>

        </form>

      </div>

    </div>
  );
}

export default AdminRegister;
