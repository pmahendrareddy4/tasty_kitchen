import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Cookies from 'js-cookie';
import { FiMenu, FiX, FiShoppingCart, FiLogOut } from 'react-icons/fi';
import logo from '../assets/logo.png';
import { CartContext } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartList } = useContext(CartContext);
  const cartCount = cartList.length;

  const handleLogout = () => {
    Cookies.remove('jwt_token');
    navigate('/login');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header-container">
      <div className="container header-content">
        <Link to="/" className="logo-container">
          <img
            src={logo}
            alt="website logo"
            className="logo-img"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' fill='%23f1f5f9'/%3E%3Ctext x='50' y='50' font-family='Arial' font-size='14' fill='%2394a3b8' text-anchor='middle' dominant-baseline='middle'%3ELogo%3C/text%3E%3C/svg%3E";
              e.target.classList.add('logo-fallback');
            }}
          />
          <h1 className="logo-text">Tasty Kitchens</h1>
        </Link>

        <nav className="desktop-nav">
          <ul className="nav-links">
            <li>
              <Link
                to="/"
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className={`nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
              >
                Cart
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
          </ul>
          <button className="btn-primary logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </nav>

        <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
          {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu">
          <ul className="mobile-nav-links">
            <li>
              <Link
                to="/"
                className={`mobile-nav-link ${location.pathname === '/' ? 'active' : ''}`}
                onClick={toggleMobileMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className={`mobile-nav-link ${location.pathname === '/cart' ? 'active' : ''}`}
                onClick={toggleMobileMenu}
              >
                Cart
                {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
            <li>
              <button className="mobile-logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Header;