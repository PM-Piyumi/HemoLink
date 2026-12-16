function Login({ onBack }) {
  return (
    <div style={{ maxWidth: '400px', margin: '60px auto', background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
      <h2 style={{ color: '#dc2626', marginBottom: '20px', textAlign: 'center' }}>🩸 HemoLink Login</h2>
      
      <div style={{ marginBottom: '15px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Email</label>
        <input type="email" placeholder="Enter your email" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
      </div>

      <div style={{ marginBottom: '20px' }}>
        <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Password</label>
        <input type="password" placeholder="Enter password" style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #ccc' }} />
      </div>

      <button className="btn-primary" style={{ width: '100%', padding: '12px', marginBottom: '10px' }}>
        Login
      </button>

      <button className="btn-outline" style={{ width: '100%', padding: '10px' }} onClick={onBack}>
        ← Back to Home
      </button>
    </div>
  )
}

export default Login