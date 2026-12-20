import { useState } from 'react'
import './HospitalDashboard.css'

function HospitalDashboard({ onBack }) {
  const [donors, setDonors] = useState([
    { id: 'HL-DNR-104', bloodGroup: 'O+', component: 'Platelets', distance: '2.3 km', status: 'Travelling', reqId: 'REQ-201' },
    { id: 'HL-DNR-118', bloodGroup: 'O+', component: 'Whole Blood', distance: '4.1 km', status: 'Accepted', reqId: 'REQ-201' },
    { id: 'HL-DNR-125', bloodGroup: 'A+', component: 'Whole Blood', distance: '6.8 km', status: 'Viewed', reqId: 'REQ-202' },
    { id: 'HL-DNR-132', bloodGroup: 'B-', component: 'Platelets', distance: '8.5 km', status: 'Notified', reqId: 'REQ-203' },
    { id: 'HL-DNR-140', bloodGroup: 'O+', component: 'Whole Blood', distance: '3.0 km', status: 'Declined', reqId: 'REQ-201' },
  ])

  const [filterStatus, setFilterStatus] = useState('All')
  const [qrInput, setQrInput] = useState('')
  const [verifiedReceipt, setVerifiedReceipt] = useState(null)
  const [verifyError, setVerifyError] = useState('')

  const filteredDonors = filterStatus === 'All'
    ? donors
    : donors.filter((d) => d.status === filterStatus)

  const handleSelectForQR = (donorId) => {
    setQrInput(donorId)
    setVerifyError('')
  }

  const handleVerifyDonation = (e) => {
    e.preventDefault()
    const cleanId = qrInput.trim().toUpperCase()
    const matched = donors.find((d) => d.id === cleanId)

    if (!matched) {
      setVerifyError('Invalid QR / Donor ID. Try selecting a donor from the list (e.g., HL-DNR-104).')
      return
    }

    setDonors((prev) =>
      prev.map((d) => (d.id === cleanId ? { ...d, status: 'Completed' } : d))
    )

    setVerifiedReceipt({
      receiptNo: `RCP-${Math.floor(100000 + Math.random() * 900000)}`,
      donorId: matched.id,
      bloodGroup: matched.bloodGroup,
      component: matched.component,
      hospital: 'Teaching Hospital Karapitiya',
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    })
    setVerifyError('')
    setQrInput('')
  }

  const handlePrintReceipt = () => {
    window.print()
  }

  return (
    <div className="hosp-page">
      {/* Top Hospital Header */}
      <div className="hosp-header">
        <div>
          <span className="hosp-badge">🏥 Verified Hospital Representative</span>
          <h2>Teaching Hospital Karapitiya — Coordination Portal</h2>
          <p>Monitor donor responses, verify QR donor cards, and issue donation receipts.</p>
        </div>
        <button className="btn-outline" onClick={onBack}>
          ← Back to Home
        </button>
      </div>

      {/* Summary Stats Cards */}
      <div className="hosp-stats">
        <div className="stat-card">
          <h3>3</h3>
          <p>Active Emergency Requests</p>
        </div>
        <div className="stat-card">
          <h3>{donors.length}</h3>
          <p>Matched & Notified Donors</p>
        </div>
        <div className="stat-card highlight-green">
          <h3>{donors.filter((d) => d.status === 'Accepted' || d.status === 'Travelling').length}</h3>
          <p>Accepted / Travelling</p>
        </div>
        <div className="stat-card highlight-blue">
          <h3>{donors.filter((d) => d.status === 'Completed').length}</h3>
          <p>Verified Donations Today</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="hosp-grid">
        {/* Left: Donor Response Tracker (FR-11) */}
        <div className="hosp-card">
          <div className="card-top">
            <h3>📡 Donor Response Tracker</h3>
            <div className="filter-group">
              {['All', 'Travelling', 'Accepted', 'Viewed', 'Notified', 'Completed'].map((st) => (
                <button
                  key={st}
                  className={`filter-btn ${filterStatus === st ? 'active' : ''}`}
                  onClick={() => setFilterStatus(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="table-wrap">
            <table className="hosp-table">
              <thead>
                <tr>
                  <th>Masked Donor ID</th>
                  <th>Blood / Component</th>
                  <th>Distance</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonors.map((donor) => (
                  <tr key={donor.id}>
                    <td><strong>{donor.id}</strong></td>
                    <td>{donor.bloodGroup} ({donor.component})</td>
                    <td>{donor.distance}</td>
                    <td>
                      <span className={`status-pill status-${donor.status.toLowerCase()}`}>
                        {donor.status}
                      </span>
                    </td>
                    <td>
                      {donor.status !== 'Completed' && donor.status !== 'Declined' ? (
                        <button
                          className="mini-btn"
                          onClick={() => handleSelectForQR(donor.id)}
                        >
                          Select for QR
                        </button>
                      ) : (
                        <span className="muted-text">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right: QR Verification & PDF Receipt (FR-12 & FR-13) */}
        <div className="hosp-card">
          <h3>📷 QR Donation Verification & Receipt</h3>
          <p className="card-sub">
            Scan or enter the donor&apos;s digital QR card ID upon arrival to confirm donation and generate a PDF receipt.
          </p>

          <form onSubmit={handleVerifyDonation} className="qr-form">
            <label>Donor QR / Digital Card ID</label>
            <div className="qr-input-row">
              <input
                type="text"
                placeholder="e.g. HL-DNR-104"
                value={qrInput}
                onChange={(e) => setQrInput(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Verify QR
              </button>
            </div>
            {verifyError && <p className="error-msg">{verifyError}</p>}
          </form>

          {verifiedReceipt && (
            <div className="receipt-box">
              <div className="receipt-head">
                <span>✅ Donation Verified</span>
                <strong>{verifiedReceipt.receiptNo}</strong>
              </div>
              <div className="receipt-body">
                <p><strong>Donor ID:</strong> {verifiedReceipt.donorId}</p>
                <p><strong>Hospital:</strong> {verifiedReceipt.hospital}</p>
                <p><strong>Donation:</strong> {verifiedReceipt.bloodGroup} — {verifiedReceipt.component}</p>
                <p><strong>Date & Time:</strong> {verifiedReceipt.date} at {verifiedReceipt.time}</p>
              </div>
              <button className="btn-danger full-btn" onClick={handlePrintReceipt}>
                📄 Download / Print PDF Receipt
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default HospitalDashboard