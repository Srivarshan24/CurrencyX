import React, { useState } from 'react';

function LoginCard({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submitLogin = (e) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Please fill out all fields.');
      return;
    }
    const userDisplay = email.split('@')[0];
    onLoginSuccess(userDisplay);
  };

  return (
    <div className="login-inner-form">
      <div className="auth-header">
        <h3>Portal Login</h3>
        <p>Sign in to unlock personalized exchange metrics</p>
      </div>

      <form onSubmit={submitLogin}>
        <div className="form-field">
          <label>Email Address</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="student@university.edu"
            className="input-field"
          />
        </div>

        <div className="form-field">
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="••••••••"
            className="input-field"
          />
        </div>

        <button type="submit" className="action-submit-btn">LOGIN</button>
      </form>
    </div>
  );
}

export default LoginCard;
