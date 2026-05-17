import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';

import './OffersCarousel.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const OffersCarousel = () => {
  const [offers, setOffers] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);

  useEffect(() => {
    getOffers();
  }, []);

  const getOffers = async () => {
    setApiStatus(apiStatusConstants.inProgress);

    const jwtToken = Cookies.get('jwt_token');

    const apiUrl = 'https://apis.ccbp.in/restaurants-list/offers';

    const options = {
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
      method: 'GET',
    };

    try {
      const response = await fetch(apiUrl, options);

      if (response.ok) {
        const data = await response.json();

        setOffers(data.offers);

        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const renderLoadingView = () => (
    <div>Loading...</div>
  );

  const renderSuccessView = () => (
    <div className="carousel-container">
      {offers.map((offer) => (
        <img
          key={offer.id}
          src={offer.image_url}
          alt="offer"
          width="300"
        />
      ))}
    </div>
  );

  switch (apiStatus) {
    case apiStatusConstants.success:
      return renderSuccessView();

    case apiStatusConstants.inProgress:
      return renderLoadingView();

    default:
      return null;
  }
};

export default OffersCarousel;