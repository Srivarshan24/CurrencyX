import React, { useState } from 'react';

function Navbar({ user, setUser, darkMode, setDarkMode }) {
  const [showForm, setShowForm] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [passInput, setPassInput] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (nameInput.trim() === '') return;
    setUser(nameInput);
    setNameInput('');
    setPassInput('');
    setShowForm(false);
  };

  const handleLogout = () => {
    setUser('');
  };

  return (
    <div>
      <div className="top-bar">
        <div className="brand">CurrencyX</div>

        <div className="auth-area">
          <button
            className="btn-theme"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          {user ? (
            <>
              <span className="welcome-badge">Welcome, {user}!</span>
              <button className="btn-logout" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button className="btn-login" onClick={() => setShowForm(!showForm)}>
              {showForm ? 'Close' : 'Login'}
            </button>
          )}
        </div>
      </div>

      {showForm && !user && (
        <form className="login-popup" onSubmit={handleLogin}>
          <h4>Student Login</h4>
          <input
            type="text"
            placeholder="Enter your name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={passInput}
            onChange={(e) => setPassInput(e.target.value)}
            required
          />
          <button type="submit" className="btn-submit">Sign In</button>
        </form>
      )}
    </div>
  );
}

export default Navbar;
