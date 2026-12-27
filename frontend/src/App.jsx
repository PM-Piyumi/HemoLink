
import { useState } from 'react'
import './App.css'

import Login from './pages/Login'
import Register from './pages/Register'
import DonorRegister from './pages/DonorRegister'
import HospitalRegister from './pages/HospitalRegister'
import AdminRegister from './pages/AdminRegister'
import HospitalDashboard from './pages/HospitalDashboard'
import RequestBlood from './RequestBlood'

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app-wrapper">

      {/* NAVIGATION BAR */}
      {currentPage !== 'register' &&
       currentPage !== 'request-blood' && (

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

        <header className="hero">

          <h2>Emergency Blood & Platelet Donor Platform</h2>

          <p>
            Find compatible blood and platelet donors near you quickly during emergencies.
          </p>

          <div className="hero-buttons">

            <button className="btn-primary big-btn">
              🔍 Find a Donor
            </button>

            <button
              className="btn-danger big-btn"
              onClick={() => setCurrentPage('request-blood')}
            >
              🚨 Request Blood Now
            </button>

          </div>

        </header>
      )}

      {/* LOGIN PAGE */}
      {currentPage === 'login' && (
        <Login
          onBack={() => setCurrentPage('home')}
        />
      )}

      {/* REGISTER ROLE SELECTION PAGE */}
      {currentPage === 'register' && (

        <Register
          onBack={() => setCurrentPage('home')}

          onSelectRole={(role) => {

            if (role === 'donor') {
              setCurrentPage('donor-register')
            }

            else if (role === 'hospital') {
              setCurrentPage('hospital-register')
            }

            else if (role === 'admin') {
              setCurrentPage('admin-register')
            }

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
      {currentPage === 'donor-register' && (
        <DonorRegister />
      )}

      {/* HOSPITAL REGISTER */}
      {currentPage === 'hospital-register' && (
        <HospitalRegister />
      )}

      {/* ADMIN REGISTER */}
      {currentPage === 'admin-register' && (
        <AdminRegister />
      )}

      {/* HOSPITAL DASHBOARD */}
      {currentPage === 'hospital-dashboard' && (

        <HospitalDashboard
          onBack={() => setCurrentPage('home')}
        />

      )}

      {/* EMERGENCY REQUEST PAGE */}
      {currentPage === 'request-blood' && (

        <RequestBlood
          onBack={() => setCurrentPage('home')}
        />

      )}

    </div>
  )
}

export default App
