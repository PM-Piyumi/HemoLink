import { useState, useEffect } from 'react'
import './RequestBlood.css'

function RequestBlood({ onBack }) {
  const initialTime = 14 * 60 + 32

  const [timeLeft, setTimeLeft] = useState(initialTime)
  const [status, setStatus] = useState('pending')
  const [activeMenu, setActiveMenu] = useState('Requests')

  // Countdown timer
  useEffect(() => {
    if (status !== 'pending') return

    const timer = setInterval(() => {
      setTimeLeft(prev => Math.max(prev - 1, 0))
    }, 1000)

    return () => clearInterval(timer)
  }, [status])

  // Stop the request when the timer expires
  useEffect(() => {
    if (timeLeft === 0 && status === 'pending') {
      setStatus('expired')
    }
  }, [timeLeft, status])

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

  // Reset request and timer
  const resetRequest = () => {
    setTimeLeft(initialTime)
    setStatus('pending')
    setActiveMenu('Requests')
  }

  return (
    <div className="rb-dashboard">

      {/* SIDEBAR */}
      <aside className="rb-sidebar">

        <button
          className="back-button"
          onClick={onBack}
          aria-label="Back to dashboard"
        >
          ←
        </button>

        <div className="rb-logo">
          <span className="rb-drop">♥</span>
          <h2>HemoLink</h2>
        </div>

        <div className="rb-user">
          <div className="rb-avatar">●</div>

          <div>
            <h4>Hi, Donor</h4>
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

        {/* PENDING REQUEST */}
        {status === 'pending' && (
          <>
            <header className="rb-header">
              <h1>Emergency Request</h1>
              <p>A nearby hospital needs your help</p>
            </header>

            {/* EMERGENCY CARD */}
            <section className="rb-card">

              <div className="rb-card-top">
                <span className="rb-badge">
                  EMERGENCY
                </span>

                <span className="rb-expiry">
                  Expires in {minutes}:{seconds}
                </span>
              </div>

              <h2>Platelets needed: A+</h2>

              <p className="rb-hospital">
                Matara General Hospital
              </p>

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
                    <p>
                      Eligibility information requires
                      hospital confirmation
                    </p>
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

        {/* ACCEPTED / DECLINED / EXPIRED RESULT */}
        {status !== 'pending' && (
          <div className="rb-result-page">

            <div className="rb-result-card">

              {/* Result Icon */}
              <div
                className={`rb-result-icon ${
                  status === 'accepted'
                    ? 'accepted-icon'
                    : 'declined-icon'
                }`}
              >
                {status === 'accepted' ? '✓' : '✕'}
              </div>

              {/* Result Label */}
              <p
                className={`rb-result-label ${
                  status === 'accepted'
                    ? 'accepted-label'
                    : 'declined-label'
                }`}
              >
                REQUEST {status.toUpperCase()}
              </p>

              <h1>
                {status === 'accepted'
                  ? 'Thank You!'
                  : status === 'declined'
                  ? 'Request Declined'
                  : 'Request Expired'}
              </h1>

              <p className="rb-result-description">
                {status === 'accepted'
                  ? 'You have successfully accepted the emergency request. Your willingness to help is appreciated.'
                  : status === 'declined'
                  ? 'You have declined this emergency request.'
                  : 'The time limit for this emergency request has ended.'}
              </p>

              {/* Request Details */}
              <div className="rb-result-details">

                <h3>Request Details</h3>

                <div className="rb-detail-row">
                  <span>Request ID</span>
                  <strong>#REQ-0412</strong>
                </div>

                <div className="rb-detail-row">
                  <span>Hospital</span>
                  <strong>Matara General Hospital</strong>
                </div>

                <div className="rb-detail-row">
                  <span>Blood Component</span>
                  <strong>Platelets</strong>
                </div>

                <div className="rb-detail-row">
                  <span>Blood Group</span>
                  <strong>A+</strong>
                </div>

                <div className="rb-detail-row">
                  <span>Units Requested</span>
                  <strong>2</strong>
                </div>

                <div className="rb-detail-row">
                  <span>Request Status</span>

                  <strong
                    className={
                      status === 'accepted'
                        ? 'accepted-text'
                        : 'declined-text'
                    }
                  >
                    {status === 'accepted'
                      ? 'Accepted'
                      : status === 'declined'
                      ? 'Declined'
                      : 'Expired'}
                  </strong>
                </div>

              </div>

              {/* Next Step */}
              {status === 'accepted' ? (
                <div className="rb-next-step">
                  <h3>What happens next?</h3>

                  <p>
                    This is a demonstration screen. In the
                    real system, the hospital would review
                    your response and contact you through
                    an authorized channel.
                  </p>
                </div>
              ) : (
                <div className="rb-decline-note">
                  <strong>Request update</strong>

                  <p>
                    {status === 'declined'
                      ? 'Your response has been declined in this demonstration.'
                      : 'This request is no longer available for acceptance.'}
                  </p>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="rb-result-buttons">

                <button
                  className="rb-dashboard-btn"
                  onClick={onBack}
                >
                  <span>⌂</span> Go to Dashboard
                </button>

                <button
                  className="rb-requests-btn"
                  onClick={resetRequest}
                >
                  <span>←</span> Back to Requests
                </button>

              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  )
}

export default RequestBlood