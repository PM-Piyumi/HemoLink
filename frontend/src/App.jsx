import { useState } from 'react'
import './App.css'
import Login from './pages/Login'

function App() {
  // දැනට ඉන්නේ මොන page එකේද කියලා මතක තියාගන්නවා (මුලින්ම 'home')
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="container">
      {/* උඩින්ම තියෙන Navigation Bar එක */}
      <nav className="navbar">
        <h1 className="logo" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('home')}>
          🩸 HemoLink
        </h1>
        <div className="nav-links">
          <button className="btn-outline" onClick={() => setCurrentPage('login')}>
            Login
          </button>
          <button className="btn-primary">Register as Donor</button>
        </div>
      </nav>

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

      {/* currentPage එක 'login' නම් Login page එක පෙන්වනවා */}
      {currentPage === 'login' && (
        <Login onBack={() => setCurrentPage('home')} />
      )}
    </div>
  )
}

export default App