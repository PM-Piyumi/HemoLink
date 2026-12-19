
import React, { useState } from "react";
import "./HospitalRegister.css";

function HospitalRegister() {

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    hospitalName: "",
    registrationNumber: "",
    hospitalEmail: "",
    hospitalPhone: "",
    hospitalAddress: "",
    district: "",
    position: "",
    employeeId: "",
    department: "",
    consent: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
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

    if (!formData.consent) {
      alert("Please confirm your hospital staff details!");
      return;
    }

    alert("Hospital Staff Registration completed! Backend connection is the next step.");
  };

  const districts = [
    "Ampara", "Anuradhapura", "Badulla",
    "Batticaloa", "Colombo", "Galle",
    "Gampaha", "Hambantota", "Jaffna",
    "Kalutara", "Kandy", "Kegalle",
    "Kilinochchi", "Kurunegala", "Mannar",
    "Matale", "Matara", "Monaragala",
    "Mullaitivu", "Nuwara Eliya",
    "Polonnaruwa", "Puttalam", "Ratnapura",
    "Trincomalee", "Vavuniya"
  ].sort();

  return (
    <div className="hospital-register-page">

      <div className="hospital-register-container">

        {/* Heading */}
        <div className="hospital-register-heading">
          <h1>🩸 Hemo<span>Link</span></h1>
          <h2>Hospital Staff Registration</h2>
          <p>Join HemoLink and help coordinate life-saving donations.</p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Personal Information */}
          <h3>Personal Information</h3>

          <div className="hospital-form-grid">

            <div className="hospital-input full">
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

            <div className="hospital-input">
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

            <div className="hospital-input">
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

            <div className="hospital-input">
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

            <div className="hospital-input">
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

          </div>

          {/* Hospital Information */}
          <h3>Hospital Information</h3>

          <div className="hospital-form-grid">

            <div className="hospital-input full">
              <label>Hospital Name *</label>
              <input
                type="text"
                name="hospitalName"
                placeholder="Enter hospital name"
                value={formData.hospitalName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hospital-input">
              <label>Hospital Registration Number *</label>
              <input
                type="text"
                name="registrationNumber"
                placeholder="Enter registration number"
                value={formData.registrationNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hospital-input">
              <label>Hospital Email *</label>
              <input
                type="email"
                name="hospitalEmail"
                placeholder="Enter hospital email"
                value={formData.hospitalEmail}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hospital-input">
              <label>Hospital Contact Number *</label>
              <input
                type="tel"
                name="hospitalPhone"
                placeholder="Enter hospital phone"
                value={formData.hospitalPhone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hospital-input">
              <label>District *</label>
              <select
                name="district"
                value={formData.district}
                onChange={handleChange}
                required
              >
                <option value="">Select District</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </div>

            <div className="hospital-input full">
              <label>Hospital Address *</label>
              <textarea
                name="hospitalAddress"
                placeholder="Enter complete hospital address"
                value={formData.hospitalAddress}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Staff Information */}
          <h3>Staff Information</h3>

          <div className="hospital-form-grid">

            <div className="hospital-input">
              <label>Job Position *</label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                required
              >
                <option value="">Select Position</option>
                <option value="Doctor">Doctor</option>
                <option value="Nurse">Nurse</option>
                <option value="Hospital Administrator">Hospital Administrator</option>
                <option value="Blood Bank Officer">Blood Bank Officer</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="hospital-input">
              <label>Employee ID *</label>
              <input
                type="text"
                name="employeeId"
                placeholder="Enter employee ID"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>

            <div className="hospital-input full">
              <label>Department *</label>
              <input
                type="text"
                name="department"
                placeholder="Example: Blood Bank / Emergency Unit"
                value={formData.department}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          {/* Verification */}
          <div className="hospital-consent">
            <label>
              <input
                type="checkbox"
                name="consent"
                checked={formData.consent}
                onChange={handleChange}
              />
              <span>
                I confirm that the information provided is accurate
                and I am authorized to register as hospital staff.
              </span>
            </label>
          </div>

          <button type="submit" className="hospital-submit">
            Create Hospital Staff Account
          </button>

          <p className="hospital-back">
            <a href="/register">← Back to Register</a>
          </p>

          <p className="hospital-note">
            Hospital accounts require verification before approval.
          </p>

        </form>

      </div>

    </div>
  );
}

export default HospitalRegister;
