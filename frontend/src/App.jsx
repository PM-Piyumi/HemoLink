import { useState } from 'react'
import './App.css'

import Login from './pages/Login'
import Register from './pages/Register'
import DonorRegister from './pages/DonorRegister'
import HospitalRegister from './pages/HospitalRegister'
import AdminRegister from './pages/AdminRegister'
import HospitalDashboard from './pages/HospitalDashboard'
import AdminDashboard from './pages/AdminDashboard'
import RequestBlood from './RequestBlood'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app-wrapper">

      {/* NAVIGATION BAR (Register page එකටත් මේකම එනවා) */}
      {currentPage !== 'request-blood' && (
        <nav className="navbar">

          <h1
            className="logo"
            style={{ cursor: 'pointer' }}
            onClick={() => setCurrentPage('home')}
          >
            🩸 HemoLink
          </h1>

          <div className="nav-links">

            <button
              className="btn-outline"
              onClick={() => setCurrentPage('hospital-dashboard')}
            >
              🏥 Hospital Portal
            </button>

            <button
              className="btn-outline"
              onClick={() => setCurrentPage('request-blood')}
            >
              🚨 Donor Requests
            </button>

            <button
              className="btn-outline"
              onClick={() => setCurrentPage('admin-dashboard')}
            >
              🛡️ Admin Dashboard
            </button>

            <button
              className="btn-outline"
              onClick={() => setCurrentPage('login')}
            >
              Login
            </button>

            <button
              className="btn-primary"
              onClick={() => setCurrentPage('register')}
            >
              Register
            </button>

          </div>

        </nav>
      )}

      {/* HOME PAGE */}
      {currentPage === 'home' && (
        <main className="home-main">

          <header className="hero">
            <span className="hero-badge">
              🩸 Geographical &amp; Compatibility-Driven Coordination
            </span>

            <h2>Emergency Blood &amp; Platelet Donor Platform</h2>

            <p>
              Find compatible blood and platelet donors near you quickly during emergencies
              with smart distance matching, two-way privacy protection, and instant QR verification.
            </p>

            <div className="hero-buttons">
              <button
                className="btn-primary big-btn"
                onClick={() => setCurrentPage('register')}
              >
                🔍 Find / Join as Donor
              </button>

              <button
                className="btn-danger big-btn"
                onClick={() => setCurrentPage('request-blood')}
              >
                🚨 Request Blood Now
              </button>
            </div>

            <div className="hero-highlights">
              <div className="highlight-pill">📍 5–25 km Dynamic Radius</div>
              <div className="highlight-pill">🔒 Two-Way Privacy Shield</div>
              <div className="highlight-pill">📷 QR Donation Verification</div>
              <div className="highlight-pill">📄 Instant PDF Receipts</div>
            </div>
          </header>

          {/* PLATFORM PORTAL CARDS */}
          <section className="portal-section">
            <h3 className="section-title">Platform Portals</h3>
            <p className="section-sub">
              Choose a role below to explore the HemoLink emergency coordination workflows
            </p>

            <div className="portal-grid">
              <div className="portal-card">
                <div>
                  <div className="portal-icon">🩸</div>
                  <h4>Donor Portal</h4>
                  <p>
                    View matched emergency requests, check compatibility score,
                    protect your identity until acceptance, and manage your digital donor card.
                  </p>
                </div>
                <button
                  className="btn-outline full-card-btn"
                  onClick={() => setCurrentPage('request-blood')}
                >
                  Open Donor Requests →
                </button>
              </div>

              <div className="portal-card">
                <div>
                  <div className="portal-icon">🏥</div>
                  <h4>Hospital Representative</h4>
                  <p>
                    Monitor live donor responses (Accepted, Travelling, Viewed),
                    verify donor QR cards on arrival, and download PDF donation receipts.
                  </p>
                </div>
                <button
                  className="btn-primary full-card-btn"
                  onClick={() => setCurrentPage('hospital-dashboard')}
                >
                  Open Hospital Portal →
                </button>
              </div>

              <div className="portal-card">
                <div>
                  <div className="portal-icon">🛡️</div>
                  <h4>Account Registration</h4>
                  <p>
                    Register new Donor, Hospital Staff, or Super Administrator accounts
                    with verified credentials and role-based access control.
                  </p>
                </div>
                <button
                  className="btn-outline full-card-btn"
                  onClick={() => setCurrentPage('register')}
                >
                  Register Account →
                </button>
              </div>
            </div>
          </section>

          <footer className="app-footer">
            <p>🩸 HemoLink • University of Ruhuna — Department of Information Technology</p>
          </footer>

        </main>
      )}

      {/* LOGIN PAGE */}
      {currentPage === 'login' && (
        <Login
          onBack={() => setCurrentPage('home')}
          onGoToRegister={() => setCurrentPage('register')}
          onLoginSuccess={(selectedRole) => {
            if (selectedRole === 'donor') setCurrentPage('request-blood')
            else if (selectedRole === 'hospital') setCurrentPage('hospital-dashboard')
            else if (selectedRole === 'admin') setCurrentPage('admin-dashboard')
          }}
        />
      )}

      {/* REGISTER ROLE SELECTION PAGE */}
      {currentPage === 'register' && (
        <Register
          onBack={() => setCurrentPage('home')}
          onGoToLogin={() => setCurrentPage('login')}
          onSelectRole={(role) => {
            if (role === 'donor') setCurrentPage('donor-register')
            else if (role === 'hospital') setCurrentPage('hospital-register')
            else if (role === 'admin') setCurrentPage('admin-register')
          }}
        />
      )}

      {/* REGISTRATION BACK BUTTON */}
      {(currentPage === 'donor-register' ||
        currentPage === 'hospital-register' ||
        currentPage === 'admin-register') && (
        <div style={{ padding: '15px 40px 0' }}>
          <button
            className="btn-outline"
            onClick={() => setCurrentPage('register')}
          >
            ← Back to Role Selection
          </button>
        </div>
      )}

      {/* DONOR REGISTER */}
      {currentPage === 'donor-register' && <DonorRegister />}

      {/* HOSPITAL REGISTER */}
      {currentPage === 'hospital-register' && <HospitalRegister />}

      {/* ADMIN REGISTER */}
      {currentPage === 'admin-register' && <AdminRegister />}

      {/* HOSPITAL DASHBOARD */}
      {currentPage === 'hospital-dashboard' && (
        <HospitalDashboard onBack={() => setCurrentPage('home')} />
      )}

      {/* ADMIN DASHBOARD PAGE */}
      {currentPage === 'admin-dashboard' && (
        <AdminDashboard />
      )}

      {/* EMERGENCY REQUEST PAGE */}
      {currentPage === 'request-blood' && (
        <RequestBlood onBack={() => setCurrentPage('home')} />
      )}

    </div>
  )
}

export default App