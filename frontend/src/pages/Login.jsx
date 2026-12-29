import { useState } from 'react'

function Login({ onBack, onGoToRegister, onLoginSuccess }) {
  const [role, setRole] = useState('donor')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (onLoginSuccess) {
      onLoginSuccess(role)
    }
  }

  return (
    <div style={{ padding: '48px 20px' }}>
      <form
        onSubmit={handleSubmit}
        style={{
          maxWidth: '450px',
          margin: '0 auto',
          background: 'white',
          padding: '36px 34px',
          borderRadius: '14px',
          borderTop: '4px solid #dc2626',
          boxShadow: '0 8px 24px rgba(220, 38, 38, 0.09)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: '26px' }}>
          <span
            style={{
              display: 'inline-block',
              background: '#fef2f2',
              color: '#dc2626',
              fontSize: '12px',
              fontWeight: 'bold',
              padding: '5px 12px',
              borderRadius: '20px',
              marginBottom: '10px',
              border: '1px solid #fecdd3'
            }}
          >
            🔐 Secure Role-Based Access
          </span>
          <h2 style={{ color: '#dc2626', fontSize: '26px', marginBottom: '6px' }}>
            🩸 HemoLink Login
          </h2>
          <p style={{ color: '#6b7280', fontSize: '14px' }}>
            Sign in to access your coordination portal
          </p>
        </div>

        {/* ROLE SELECTOR */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#374151' }}>
            Login As
          </label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '14px',
              background: '#ffffff',
              color: '#111827'
            }}
          >
            <option value="donor">🩸 Donor</option>
            <option value="hospital">🏥 Hospital Representative</option>
            <option value="admin">🛡️ Super Administrator</option>
          </select>
        </div>

        {/* EMAIL */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#374151' }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '8px',
              border: '1px solid #d1d5db',
              fontSize: '14px'
            }}
          />
        </div>

        {/* PASSWORD WITH SHOW/HIDE */}
        <div style={{ marginBottom: '22px' }}>
          <label style={{ display: 'block', marginBottom: '6px', fontWeight: 'bold', fontSize: '14px', color: '#374151' }}>
            Password
          </label>
          <div style={{ position: 'relative' }}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                width: '100%',
                padding: '11px 55px 11px 12px',
                borderRadius: '8px',
                border: '1px solid #d1d5db',
                fontSize: '14px'
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'transparent',
                border: 'none',
                color: '#dc2626',
                fontWeight: 'bold',
                fontSize: '13px',
                cursor: 'pointer'
              }}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
        </div>

        {/* SIGN IN BUTTON */}
        <button
          type="submit"
          className="btn-primary"
          style={{ width: '100%', padding: '12px', fontSize: '15px', marginBottom: '10px' }}
        >
          Sign In →
        </button>

        {/* BACK TO HOME BUTTON */}
        <button
          type="button"
          className="btn-outline"
          style={{ width: '100%', padding: '11px', fontSize: '14px' }}
          onClick={onBack}
        >
          ← Back to Home
        </button>

        {/* REGISTER LINK */}
        <p style={{ textAlign: 'center', marginTop: '18px', fontSize: '14px', color: '#6b7280' }}>
          Don&apos;t have an account?{' '}
          <span
            onClick={onGoToRegister}
            style={{ color: '#dc2626', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
          >
            Register here
          </span>
        </p>
      </form>
    </div>
  )
}

export default Login