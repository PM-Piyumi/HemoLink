import { useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import DonorRegister from './pages/DonorRegister'
import HospitalRegister from './pages/HospitalRegister'
import AdminRegister from './pages/AdminRegister'

function App() {
  // දැනට ඉන්නේ මොන page එකේද කියලා මතක තියාගන්නවා (මුලින්ම 'home')
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="container">
      {/* උඩින්ම තියෙන Navigation Bar එක */}
      {currentPage !== 'register' && (
      <nav className="navbar">
        <h1 className="logo" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
          🩸 HemoLink
        </h1>
        <div className="nav-links">
          <button className="btn-outline" onClick={() => setCurrentPage('login')}>
            Login
          </button>
          <button className="btn-primary"
            onClick={() => setCurrentPage('register')}
            >
            Register as Donor</button>
        </div>
      </nav>
      )}
      {/* currentPage එක 'home' නම් Home page එක පෙන්වනවා */}
      {currentPage === 'home' && (
        <header className="hero">
          <h2>Emergency Blood & Platelet Donor Platform</h2>
          <p>
            Find compatible blood and platelet donors near you quickly during emergencies.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary big-btn">🔍 Find a Donor</button>
            <button className="btn-danger big-btn">🚨 Request Blood Now</button>
          </div>
        </header>
      )}

      {/* HOME PAGE */}
      {currentPage === 'login' && (
        <Login onBack={() => setCurrentPage('home')} />
      )}
      
    {/* REGISTER PAGE */}
      {currentPage === 'register' && (

        <Register
          onBack={() => setCurrentPage('home')}
          onSelectRole={(role)=>{
            if (role === 'donor') {
              setCurrentPage ('donor-register')
            }
            else if (role === 'hospital'){
              setCurrentPage ('hospital-register')
            }
            else if (role === 'admin') {
              setCurrentPage ('admin-register')
            }
          }}
        />
      )}
     {/* DONOR REGISTRATION PAGE */}
     {currentPage === 'donor-register' && (
       <DonorRegister />
      )}
       {/* HOSPITAL STAFF REGISTRATION PAGE */}
      {currentPage === 'hospital-register' && (
        <HospitalRegister />
      )}
      {currentPage === 'admin-register' && (
  <AdminRegister />
       )}
    </div>
  )
}

export default App