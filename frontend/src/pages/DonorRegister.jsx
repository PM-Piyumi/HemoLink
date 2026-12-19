
import React, { useState } from "react";
import "./DonorRegister.css";

function DonorRegister() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    dateOfBirth: "",
    gender: "",
    bloodGroup: "",
    donationType: "",
    address: "",
    district: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.password.length < 8) {
      alert("Password must have at least 8 characters!");
      return;
    }

    alert("Form completed! Backend connection is the next step.");
  };

  return (
    <div className="donor-register-page">

      <div className="donor-register-container">

        <div className="donor-register-heading">
          <h1>🩸 Hemo<span>Link</span></h1>
          <h2>Donor Registration</h2>
          <p>Join HemoLink and help save lives.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <h3>Personal Information</h3>

          <div className="donor-form-grid">

            <div className="donor-input full">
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

            <div className="donor-input">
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

            <div className="donor-input">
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

            <div className="donor-input">
              <label>Password *</label>
              <input
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
                value={formData.password}
                onChange={handleChange}
                minLength="8"
                required
              />
            </div>

            <div className="donor-input">
              <label>Confirm Password *</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <div className="donor-input">
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="donor-input">
              <label>Gender *</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </div>

          </div>

          <h3>Donor Information</h3>

          <div className="donor-form-grid">

            <div className="donor-input">
              <label>Blood Group *</label>
              <select
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
                required
              >
                <option value="">Select Blood Group</option>
                {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(group => (
                  <option key={group} value={group}>{group}</option>
                ))}
              </select>
            </div>

            <div className="donor-input">
              <label>Donation Type *</label>
              <select
                name="donationType"
                value={formData.donationType}
                onChange={handleChange}
                required
              >
                <option value="">Select Donation Type</option>
                <option value="Blood">Blood</option>
                <option value="Platelets">Platelets</option>
                <option value="Both">Both</option>
              </select>
            </div>

          </div>

          <h3>Location Information</h3>

          <div className="donor-form-grid">

            <div className="donor-input full">
              <label>Address *</label>
              <textarea
                name="address"
                placeholder="Enter your address"
                value={formData.address}
                onChange={handleChange}
                required
              />
            </div>

            <div className="donor-input full">
              <label>District *</label>
              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                required
              >
                <option value="">Select District</option>
                {[
                  "Ampara", "Anuradhapura", "Badulla",
                  "Batticaloa", "Colombo", "Galle",
                  "Gampaha", "Hambantota", "Jaffna",
                  "Kalutara", "Kandy", "Kegalle",
                  "Kilinochchi", "Kurunegala", "Mannar",
                  "Matale", "Matara", "Monaragala",
                  "Mullaitivu", "Nuwara Eliya",
                  "Polonnaruwa", "Puttalam", "Ratnapura",
                  "Trincomalee", "Vavuniya"
                ].sort().map(district => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

          </div>

          <button type="submit" className="donor-submit">
            Create Donor Account
          </button>

          <p className="donor-back">
            <a href="/register">← Back to Register</a>
          </p>

        </form>

      </div>

    </div>
  );
}

export default DonorRegister;
