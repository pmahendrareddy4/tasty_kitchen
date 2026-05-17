import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import logo from '../assets/logo.png';
import './Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showSubmitError, setShowSubmitError] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();

  const token = Cookies.get('jwt_token');
  if (token !== undefined) {
    return <Navigate to="/" replace />;
  }

  const onSubmitSuccess = (jwtToken) => {
    Cookies.set('jwt_token', jwtToken, { expires: 30, path: '/' });
    navigate('/', { replace: true });
  };

  const onSubmitFailure = (errorMsg) => {
    setShowSubmitError(true);
    setErrorMsg(errorMsg);
  };

  const submitForm = async (event) => {
    event.preventDefault();
    const userDetails = { username, password };
    const url = 'https://apis.ccbp.in/login';
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    };
    
    try {
      const response = await fetch(url, options);
      const data = await response.json();
      if (response.ok === true) {
        onSubmitSuccess(data.jwt_token);
      } else {
        onSubmitFailure(data.error_msg);
      }
    } catch (error) {
      onSubmitFailure('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card animate-fade-in">
        <div className="login-logo-container">
          <img
            src={logo}
            alt="website logo"
            className="login-logo"
          />
          <h1 className="login-title">Tasty Kitchens</h1>
        </div>
        <h2 className="login-heading">Login</h2>
        <form className="login-form" onSubmit={submitForm}>
          <div className="input-group">
            <label htmlFor="username">USERNAME</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username (rahul)"
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">PASSWORD</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password (rahul@2021)"
            />
          </div>
          <button type="submit" className="btn-primary login-btn">
            Login
          </button>
          {showSubmitError && <p className="error-message">*{errorMsg}</p>}
        </form>
      </div>
      <div className="login-image-container">
        <img
          src="https://res.cloudinary.com/dppqxgtd8/image/upload/v1709210404/Rectangle_1456_nwnqjx.png"
          alt="website login"
          className="login-image"
        />
      </div>
    </div>
  );
};

export default Login;