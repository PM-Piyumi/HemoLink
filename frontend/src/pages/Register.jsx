import React from "react";
import "./Register.css";

function Register({ onBack, onSelectRole, onGoToLogin }) {
  const handleRegister = (role) => {
    if (role === "donor") {
      onSelectRole("donor");
    } else if (role === "hospital") {
      onSelectRole("hospital");
    } else if (role === "admin") {
      onSelectRole("admin");
    }
  };

  return (
    <div className="register-page">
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
              Register as a blood or platelet donor and save lives.
            </p>
            <button onClick={() => handleRegister("donor")}>
              Register →
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">🏥</div>
            <h2>Hospital Staff</h2>
            <p>
              Register as a hospital representative to request donations.
            </p>
            <button onClick={() => handleRegister("hospital")}>
              Register →
            </button>
          </div>

          <div className="role-card">
            <div className="role-icon">🛡️</div>
            <h2>Admin</h2>
            <p>
              System management and platform administration.
            </p>
            <button onClick={() => handleRegister("admin")}>
              Register →
            </button>
          </div>
        </div>

        {/* Login Link & Back Button */}
        <div className="login-link">
          Already have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              if (onGoToLogin) onGoToLogin();
              else onBack();
            }}
          >
            Log In
          </a>
        </div>

        <div style={{ textAlign: "center", marginTop: "18px" }}>
          <button type="button" className="btn-outline" onClick={onBack}>
            ← Back to Home
          </button>
        </div>
      </main>
    </div>
  );
}

export default Register;