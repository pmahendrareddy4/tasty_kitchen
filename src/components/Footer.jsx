import React from 'react';
import {
  FaPinterestSquare,
  FaInstagram,
  FaTwitter,
  FaFacebookSquare,
} from 'react-icons/fa';
import logo from '../assets/logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-logo-section">
          <img
            src={logo}
            alt="website-footer-logo"
            className="footer-logo"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f1f5f9'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='14' fill='%2394a3b8' text-anchor='middle' dominant-baseline='middle'%3ELogo%3C/text%3E%3C/svg%3E";
              e.target.style.border = '1px dashed #cbd5e1';
            }}
          />
          <h1 className="footer-heading">Tasty Kitchens</h1>
        </div>
        <p className="footer-description">
          The only thing we are serious about is food. Contact us on
        </p>
        <div className="social-icons">
          <FaPinterestSquare className="social-icon" testid="pintrest-social-icon" />
          <FaInstagram className="social-icon" testid="instagram-social-icon" />
          <FaTwitter className="social-icon" testid="twitter-social-icon" />
          <FaFacebookSquare className="social-icon" testid="facebook-social-icon" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;