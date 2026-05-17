import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';
import './RestaurantCard.css';

const RestaurantCard = ({ restaurant }) => {
  const { id, name, cuisine, userRating, imageUrl } = restaurant;
  const { rating, totalReviews } = userRating;

  return (
    <Link to={`/restaurant/${id}`} className="restaurant-card-link">
      <div className="restaurant-card" testid="restaurant-item">
        <div className="restaurant-image-container">
          <img src={imageUrl} alt="restaurant" className="restaurant-image" />
        </div>
        <div className="restaurant-info">
          <h3 className="restaurant-name">{name}</h3>
          <p className="restaurant-cuisine">{cuisine}</p>
          <div className="restaurant-rating-container">
            <div className="rating-box">
              <FaStar className="star-icon" />
              <span className="rating-text">{rating}</span>
            </div>
            <span className="reviews-text">({totalReviews} ratings)</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;