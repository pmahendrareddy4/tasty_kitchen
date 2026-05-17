import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Cookies from 'js-cookie';
import { Oval } from 'react-loader-spinner';
import { FaStar } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import FoodItem from '../components/FoodItem';
import './RestaurantDetails.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const RestaurantDetails = () => {
  const [restaurantData, setRestaurantData] = useState({});
  const [foodItems, setFoodItems] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const { id } = useParams();

  useEffect(() => {
    getRestaurantDetails();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const getRestaurantDetails = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const jwtToken = Cookies.get('jwt_token');
    const apiUrl = `https://apis.ccbp.in/restaurants-list/${id}`;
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
        const formattedRestaurantData = {
          rating: data.rating,
          id: data.id,
          name: data.name,
          costForTwo: data.cost_for_two,
          cuisine: data.cuisine,
          imageUrl: data.image_url,
          reviewsCount: data.reviews_count,
          opensAt: data.opens_at,
          location: data.location,
          itemsCount: data.items_count,
        };
        const formattedFoodItems = data.food_items.map((eachItem) => ({
          name: eachItem.name,
          cost: eachItem.cost,
          foodType: eachItem.food_type,
          imageUrl: eachItem.image_url,
          id: eachItem.id,
          rating: eachItem.rating,
        }));
        setRestaurantData(formattedRestaurantData);
        setFoodItems(formattedFoodItems);
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const renderLoadingView = () => (
    <div className="loader-container" testid="restaurant-details-loader">
      <Oval color="gold" height={40} width={50} />
    </div>
  );

  const renderSuccessView = () => {
    const {
      imageUrl,
      name,
      cuisine,
      location,
      rating,
      reviewsCount,
      costForTwo,
    } = restaurantData;

    return (
      <>
        <div className="restaurant-banner">
          <div className="container banner-content">
            <img src={imageUrl} alt="restaurant" className="banner-image" />
            <div className="banner-info">
              <h1 className="banner-name">{name}</h1>
              <p className="banner-cuisine">{cuisine}</p>
              <p className="banner-location">{location}</p>
              <div className="banner-stats">
                <div className="stat-item">
                  <div className="stat-value">
                    <FaStar className="banner-star" /> {rating}
                  </div>
                  <div className="stat-label">{reviewsCount}+ Ratings</div>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <div className="stat-value">₹ {costForTwo}</div>
                  <div className="stat-label">Cost for two</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="container food-items-section">
          <ul className="food-items-grid">
            {foodItems.map((item) => (
              <FoodItem key={item.id} foodItem={item} />
            ))}
          </ul>
        </div>
      </>
    );
  };

  return (
    <>
      <Header />
      <main className="main-content restaurant-details-main">
        {apiStatus === apiStatusConstants.inProgress && renderLoadingView()}
        {apiStatus === apiStatusConstants.success && renderSuccessView()}
      </main>
      <Footer />
    </>
  );
};

export default RestaurantDetails;