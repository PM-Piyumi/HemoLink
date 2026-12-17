
import React from "react";
import "./Register.css";

function Register({ onBack, onSelectRole }) {

  const handleRegister = (role) => {
    if (role === "donor") {
      onSelectRole("donor");
    } 
     else if (role === "hospital") {
    onSelectRole("hospital");
  } 
    
    else if (role === "admin") {
      alert("Admin Registration is restricted.");
    }
  };

  return (
    <div className="register-page">

      {/* Navigation Bar */}
      <header className="register-navbar">

        <div className="brand-logo">
          <span className="logo-icon">🩸</span>

          <div>
            <h2>Hemo<span>Link</span></h2>
            <p>Blood & Platelet Donor Platform</p>
          </div>
        </div>

        <nav className="nav-links">
          <a href="#" onClick={(e) => { e.preventDefault(); onBack(); }}>Home</a>
          <a href="#find-donor">Find Donor</a>
          <a href="#request">Request</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-buttons">

          <button
            type="button"
            className="login-button"
            onClick={onBack}
          >
            Log In
          </button>

          <button
            type="button"
            className="register-button"
          >
            Register
          </button>

        </div>

      </header>

      {/* Main Section */}
      <main className="register-main">

        <div className="register-heading">
          <h1>
            Create an <span>Account</span>
          </h1>

          <p>Select your role to get started</p>
        </div>

        {/* Role Cards */}
        <div className="role-container">

          <div className="role-card">
            <div className="role-icon">🩸</div>

            <h2>Donor</h2>

            <p>
              Register as a blood or platelet donor
              and save lives.
            </p>

            <button onClick={() => handleRegister("donor")}>
              Register →
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">🏥</div>

            <h2>Hospital Staff</h2>

            <p>
              Register as a hospital representative
              to request donations.
            </p>

            <button onClick={() => handleRegister("hospital")}>
              Register →
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">🛡️</div>

            <h2>Admin</h2>

            <p>
              System management and platform
              administration.
            </p>

            <button onClick={() => handleRegister("admin")}>
              Register →
            </button>
          </div>

        </div>

        {/* Login Link */}
        <div className="login-link">
          Already have an account?

          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onBack();
            }}
          >
            {" "}Log In
          </a>
        </div>

      </main>

    </div>
  );
}

export default Register;
