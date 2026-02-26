import React, { useState } from 'react';
import './sign-up.css';
import Prism from './Prism';

function SignUp({ onBack, onSignUpSuccess, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    try {
      const res = await fetch('/api/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Account created!');
        if (onSignUpSuccess) onSignUpSuccess();
      } else {
        setMessage(data.error || 'Sign-up failed');
      }
    } catch (err) {
      setMessage('Server error');
    }
  };

  return (
    <div className="signup-page">
      {/* Navbar (copied from App.jsx for visual consistency) */}
      <nav style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '13px 40px',
        background: "radial-gradient(120% 180% at 30% 20%, #00000059, #00000014 40%, #ffffff05 70%), linear-gradient(135deg, #0000002e, #ffffff0a)",
        backdropFilter: "blur(28px) saturate(190%)",
        WebkitBackdropFilter: "blur(28px) saturate(190%)",
        border: "1px solid rgba(255, 255, 255, .28)",
        boxShadow: "0 20px 40px #00000059, inset 0 1px 1px #ffffff73, inset 0 -6px 12px #ffffff14",
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative',
        zIndex: 10,
        borderRadius: '57px',
        gap: '400px'   
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '24px', fontWeight: '600', color: 'white' }}>
          <span>QuietSOS</span>
        </div>
        <div style={{ display: 'flex', gap: '30px', color: 'white', fontSize: '16px', fontWeight: '500' }}>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none', cursor: 'pointer' }} onClick={e => { e.preventDefault(); if (onBack) onBack(); }}>Home</a>
        </div>
      </nav>

      <div className="signup-prism">
        <Prism
          animationType="rotate"
          timeScale={0.5}
          height={3.5}
          baseWidth={5.5}
          scale={3.6}
          hueShift={0}
          colorFrequency={1}
          noise={0}
          glow={1}
        />
      </div>

      <div className="signup-bg">
        <div className="signup-container">
          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="signup-header">
              <h2>Create account</h2>
            </div>

            <div className="signup-field">
              <label htmlFor="name">Full name</label>
              <input id="name" type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Your name" />
            </div>

            <div className="signup-field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="you@example.com" />
            </div>

            <div className="signup-field">
              <label htmlFor="password">Password</label>
              <input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Create a password" />
            </div>

            <div className="signup-field">
              <label htmlFor="confirm">Confirm password</label>
              <input id="confirm" type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required placeholder="Repeat your password" />
            </div>

            <button type="submit" className="signup-btn">Sign Up</button>
            {message && <div className="signup-extra">{message}</div>}
            <div className="signup-extra">
              Already have an account?{' '}
              <button
                type="button"
                className="signup-link"
                onClick={() => {
                  if (onSwitchToLogin) onSwitchToLogin();
                  else if (onBack) onBack();
                }}
              >
                Login
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
