import React from 'react';

function Navbar({ onLogin, onSignup }) {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="logo">InterviewAI</div>
        <div className="nav-buttons">
          <button onClick={onLogin} className="button-outline">Log in</button>
          <button onClick={onSignup}>Sign up</button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
