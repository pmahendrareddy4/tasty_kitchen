import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import OffersCarousel from '../components/OffersCarousel';
import RestaurantsList from '../components/RestaurantsList';
import './Home.css';

const Home = () => {
  return (
    <>
      <Header />
      <main className="main-content">
        <OffersCarousel />
        <RestaurantsList />
      </main>
      <Footer />
    </>
  );
};

export default Home;