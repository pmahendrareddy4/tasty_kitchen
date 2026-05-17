import React, { useState, useEffect } from 'react';
import Cookies from 'js-cookie';
import { Oval } from 'react-loader-spinner';
import { FiChevronLeft, FiChevronRight, FiSearch } from 'react-icons/fi';
import { MdSort } from 'react-icons/md';
import RestaurantCard from './RestaurantCard';
import './RestaurantsList.css';

const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
};

const sortByOptions = [
  { id: 0, displayText: 'Highest', value: 'Highest' },
  { id: 1, displayText: 'Lowest', value: 'Lowest' },
];

const LIMIT = 9;

const RestaurantsList = () => {
  const [restaurants, setRestaurants] = useState([]);
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial);
  const [activePage, setActivePage] = useState(1);
  const [sortBy, setSortBy] = useState(sortByOptions[1].value);
  const [searchInput, setSearchInput] = useState('');
  const [totalPages, setTotalPages] = useState(0);

  useEffect(() => {
    const timerId = setTimeout(() => {
      getRestaurants();
    }, 500);
    return () => clearTimeout(timerId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchInput, activePage, sortBy]);

  const getRestaurants = async () => {
    setApiStatus(apiStatusConstants.inProgress);
    const jwtToken = Cookies.get('jwt_token');
    const offset = (activePage - 1) * LIMIT;
    const apiUrl = `https://apis.ccbp.in/restaurants-list?offset=${offset}&limit=${LIMIT}&sort_by_rating=${sortBy}&search=${searchInput}`;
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
        const formattedData = data.restaurants.map((restaurant) => ({
          hasOnlineDelivery: restaurant.has_online_delivery,
          userRating: {
            ratingText: restaurant.user_rating.rating_text,
            ratingColor: restaurant.user_rating.rating_color,
            totalReviews: restaurant.user_rating.total_reviews,
            rating: restaurant.user_rating.rating,
          },
          name: restaurant.name,
          hasTableBooking: restaurant.has_table_booking,
          isDeliveringNow: restaurant.is_delivering_now,
          costForTwo: restaurant.cost_for_two,
          cuisine: restaurant.cuisine,
          imageUrl: restaurant.image_url,
          id: restaurant.id,
          menuType: restaurant.menu_type,
          location: restaurant.location,
          opensAt: restaurant.opens_at,
          groupByTime: restaurant.group_by_time,
        }));
        setRestaurants(formattedData);
        setTotalPages(Math.ceil(data.total / LIMIT));
        setApiStatus(apiStatusConstants.success);
      } else {
        setApiStatus(apiStatusConstants.failure);
      }
    } catch (error) {
      setApiStatus(apiStatusConstants.failure);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePrevPage = () => {
    if (activePage > 1) setActivePage(activePage - 1);
  };

  const handleNextPage = () => {
    if (activePage < totalPages) setActivePage(activePage + 1);
  };

  const renderLoadingView = () => (
    <div className="loader-container" testid="restaurants-list-loader">
      <Oval color="gold" height={40} width={50} />
    </div>
  );

  const renderSuccessView = () => (
    <>
      <ul className="restaurants-grid">
        {restaurants.map((restaurant) => (
          <RestaurantCard key={restaurant.id} restaurant={restaurant} />
        ))}
      </ul>
      {totalPages > 0 && (
        <div className="pagination-container">
          <button
            className="pagination-btn"
            onClick={handlePrevPage}
            testid="pagination-left-button"
            disabled={activePage === 1}
          >
            <FiChevronLeft size={24} />
          </button>
          <span className="page-number">
            <span testid="active-page-number">{activePage}</span> of {totalPages}
          </span>
          <button
            className="pagination-btn"
            onClick={handleNextPage}
            testid="pagination-right-button"
            disabled={activePage === totalPages}
          >
            <FiChevronRight size={24} />
          </button>
        </div>
      )}
    </>
  );

  const renderFailureView = () => (
    <div className="failure-container">
      <h2>Oops! Something went wrong</h2>
      <p>We are having some trouble to complete your request. Please try again.</p>
      <button className="btn-primary" onClick={getRestaurants}>
        Retry
      </button>
    </div>
  );

  return (
    <div className="container restaurants-list-container">
      <div className="restaurants-header">
        <div>
          <h2 className="restaurants-heading">Popular Restaurants</h2>
          <p className="restaurants-description">
            Select Your favourite restaurant special dish and make your day
            happy...
          </p>
        </div>
        <div className="restaurants-controls">
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="search"
              className="search-input"
              placeholder="Search restaurants..."
              value={searchInput}
              onChange={(e) => {
                setSearchInput(e.target.value);
                setActivePage(1);
              }}
            />
            <button type="submit" className="search-btn">
              <FiSearch size={20} />
            </button>
          </form>
          <div className="sort-container">
            <MdSort size={24} color="#5a7184" />
            <span className="sort-label">Sort by</span>
            <select
              className="sort-select"
              value={sortBy}
              onChange={handleSortChange}
            >
              {sortByOptions.map((option) => (
                <option key={option.id} value={option.value}>
                  {option.displayText}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <hr className="divider" />
      {apiStatus === apiStatusConstants.inProgress && renderLoadingView()}
      {apiStatus === apiStatusConstants.success && renderSuccessView()}
      {apiStatus === apiStatusConstants.failure && renderFailureView()}
    </div>
  );
};

export default RestaurantsList;