import { useState, useEffect } from 'react'
import './RequestBlood.css'

function RequestBlood({ onBack }) {
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 32)
  const [status, setStatus] = useState('pending')
  const [activeMenu, setActiveMenu] = useState('Requests')

  useEffect(() => {
    if (status !== 'pending') return

    const timer = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0)
    }, 1000)

    return () => clearInterval(timer)
  }, [status])

  const minutes = Math.floor(timeLeft / 60)
  const seconds = String(timeLeft % 60).padStart(2, '0')

  const menuItems = [
    { icon: '▢', name: 'Dashboard' },
    { icon: '♙', name: 'My Profile' },
    { icon: '▣', name: 'Availability' },
    { icon: '▢', name: 'Requests' },
    { icon: '▤', name: 'Donation History' },
    { icon: '▢', name: 'Donor Card' },
    { icon: '⚙', name: 'Settings' }
  ]

  const resetRequest = () => {
    setStatus('pending')
    setActiveMenu('Requests')
  }

  return (
    <div className="rb-dashboard">

      {/* SIDEBAR */}
      <aside className="rb-sidebar">

        {/* Back Button */}
<button className="back-button" onClick={() => window.history.back()}>
  ← 
</button>

        <div className="rb-logo">
          <span className="rb-drop">♥</span>
          <h2>HemoLink</h2>
        </div>

        <div className="rb-user">
          <div className="rb-avatar">●</div>
          <div>
            <h4>Hi, </h4>
            <span>Donor</span>
          </div>
        </div>

        <nav className="rb-menu">
          {menuItems.map(item => (
            <div
              key={item.name}
              className={`rb-menu-item ${
                activeMenu === item.name ? 'rb-active' : ''
              }`}
              onClick={() => setActiveMenu(item.name)}
            >
              <span>{item.icon}</span>
              <p>{item.name}</p>
            </div>
          ))}
        </nav>

        <button className="rb-logout" onClick={onBack}>
          ▢ &nbsp; Log Out
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="rb-main">

        {status === 'pending' && (
          <>
            <header className="rb-header">
              <h1>Emergency Request</h1>
              <p>A nearby hospital needs your help</p>
            </header>

            {/* EMERGENCY CARD */}
            <section className="rb-card">

              <div className="rb-card-top">
                <span className="rb-badge">EMERGENCY</span>
                <span className="rb-expiry">
                  Expires in {minutes}:{seconds}
                </span>
              </div>

              <h2>Platelets needed: A+</h2>
              <p className="rb-hospital">Matara General Hospital</p>

              <div className="rb-info-grid">
                <div className="rb-info-box">
                  <span>Distance</span>
                  <h3>3.2 km</h3>
                </div>

                <div className="rb-info-box">
                  <span>Units needed</span>
                  <h3>2</h3>
                </div>

                <div className="rb-info-box">
                  <span>Request ID</span>
                  <h3>#REQ-0412</h3>
                </div>
              </div>

              <div className="rb-privacy">
                <strong>🔒 Privacy shield is active</strong>
                <p>
                  Hospital staff see only your masked ID
                  (Donor #D-4821) until you accept.
                </p>
              </div>

            </section>

            {/* MATCHING CARD */}
            <section className="rb-card rb-matching">

              <h2>Why you were matched</h2>

              <div className="rb-matching-content">

                <div className="rb-score-section">
                  <div className="rb-circle">
                    <div className="rb-circle-inner">
                      <h2>92%</h2>
                    </div>
                  </div>
                  <p>Match score</p>
                </div>

                <div className="rb-reasons">
                  <div className="rb-reason">
                    <span>✓</span>
                    <p>Blood group A+ is compatible</p>
                  </div>

                  <div className="rb-reason">
                    <span>✓</span>
                    <p>Hospital is within 5 km of you</p>
                  </div>

                  <div className="rb-reason">
                    <span>✓</span>
                    <p>Your availability is switched ON</p>
                  </div>

                  <div className="rb-reason">
                    <span>✓</span>
                    <p>Eligibility information requires hospital confirmation</p>
                  </div>
                </div>

              </div>
            </section>

            {/* ACTION BUTTONS */}
            <div className="rb-actions">

              <button
                className="rb-accept"
                onClick={() => setStatus('accepted')}
              >
                ✓ &nbsp; Accept Request
              </button>

              <button
                className="rb-decline"
                onClick={() => setStatus('declined')}
              >
                ✕ &nbsp; Decline
              </button>

            </div>
          </>
        )}

        {/* ACCEPTED INTERFACE */}
        {status === 'accepted' && (
          <div className="rb-result-page">

            <div className="rb-result-card">

              <div className="rb-result-icon accepted-icon">
                ✓
              </div>

              <span className="rb-result-label accepted-label">
                REQUEST ACCEPTED
              </span>

              <h1>Thank You,   </h1>

              <p className="rb-result-description">
                You have successfully accepted the emergency request.
                Your willingness to help is appreciated.
              </p>

              <div className="rb-result-details">
                <div>
                  <span>Request ID</span>
                  <strong>#REQ-0412</strong>
                </div>

                <div>
                  <span>Hospital</span>
                  <strong>Matara General Hospital</strong>
                </div>

                <div>
                  <span>Blood Component</span>
                  <strong>Platelets</strong>
                </div>

                <div>
                  <span>Blood Group</span>
                  <strong>A+</strong>
                </div>

                <div>
                  <span>Units Requested</span>
                  <strong>2</strong>
                </div>

                <div>
                  <span>Request Status</span>
                  <strong className="accepted-text">Accepted</strong>
                </div>
              </div>

              <div className="rb-next-step">
                <strong>What happens next?</strong>
                <p>
                  This is a demonstration screen. In the real system,
                  the hospital would review the response and contact
                  the donor through an authorized channel.
                </p>
              </div>

              <button
                className="rb-result-primary"
                onClick={onBack}
              >
                Go to Dashboard
              </button>

              <button
                className="rb-result-secondary"
                onClick={resetRequest}
              >
                Back to Requests
              </button>

            </div>
          </div>
        )}

        {/* DECLINED INTERFACE */}
        {status === 'declined' && (
          <div className="rb-result-page">

            <div className="rb-result-card">

              <div className="rb-result-icon declined-icon">
                ✕
              </div>

              <span className="rb-result-label declined-label">
                REQUEST DECLINED
              </span>

              <h1>Request Declined</h1>

              <p className="rb-result-description">
                You have declined this emergency request.
                Thank you for reviewing the request.
              </p>

              <div className="rb-result-details">

                <div>
                  <span>Request ID</span>
                  <strong>#REQ-0412</strong>
                </div>

                <div>
                  <span>Hospital</span>
                  <strong>Matara General Hospital</strong>
                </div>

                <div>
                  <span>Blood Component</span>
                  <strong>Platelets</strong>
                </div>

                <div>
                  <span>Blood Group</span>
                  <strong>A+</strong>
                </div>

                <div>
                  <span>Request Status</span>
                  <strong className="declined-text">Declined</strong>
                </div>

              </div>

              <div className="rb-decline-note">
                <strong>No problem!</strong>
                <p>
                  You can continue using HemoLink and view
                  other available requests.
                </p>
              </div>

              <button
                className="rb-result-primary"
                onClick={resetRequest}
              >
                View Requests Again
              </button>

              <button
                className="rb-result-secondary"
                onClick={onBack}
              >
                Go to Dashboard
              </button>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default RequestBlood