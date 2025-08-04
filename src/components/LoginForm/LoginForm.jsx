"use client"
import React from 'react';
import './LoginForm.css';

const LoginForm = () => {
  const handleLogin = (provider) => {
    // Placeholder for login functionality
    console.log(`Logging in with ${provider}`);
    // Implement actual OAuth flow here
  };

  return (
    <div className="container">
      <h2 className="title">Welcome Back</h2>
      <div className="input-group">
        <input type="email" placeholder="Email" className="input" />
        <input type="password" placeholder="Password" className="input" />
      </div>
      <button className="login-btn" onClick={() => handleLogin('Email')}>
        Sign in with Email
      </button>
      <div className="divider">OR</div>
      <div className="social-buttons">
        <button 
          className="social-btn google-btn" 
          onClick={() => handleLogin('Google')}
        >
          Sign in with Google
        </button>
        <button 
          className="social-btn facebook-btn" 
          onClick={() => handleLogin('Facebook')}
        >
          Sign in with Facebook
        </button>
        <button 
          className="social-btn gmail-btn" 
          onClick={() => handleLogin('Gmail')}
        >
          Sign in with Gmail
        </button>
      </div>
    </div>
  );
};

export default LoginForm;