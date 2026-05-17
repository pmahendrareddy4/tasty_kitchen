import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import './NotFound.css';

const NotFound = () => {
  return (
    <>
      <Header />
      <main className="main-content not-found-main">
        <div className="container not-found-container animate-fade-in">
          <img
            src="https://res.cloudinary.com/dppqxgtd8/image/upload/v1709210403/erroring_1_jydy3k.png"
            alt="not found"
            className="not-found-image"
          />
          <h1 className="not-found-heading">Page Not Found</h1>
          <p className="not-found-description">
            We are sorry, the page you requested could not be found. Please go
            back to the homepage.
          </p>
          <Link to="/">
            <button className="btn-primary">Home Page</button>
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;