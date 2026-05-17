import React, { useContext } from 'react';
import { FaStar } from 'react-icons/fa';
import { CartContext } from '../context/CartContext';
import './FoodItem.css';

const FoodItem = ({ foodItem }) => {
  const { imageUrl, name, cost, rating, id } = foodItem;
  const {
    cartList,
    addCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useContext(CartContext);

  const cartItem = cartList.find((item) => item.id === id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAddToCart = () => {
    addCartItem({ ...foodItem, quantity: 1 });
  };

  const handleIncrement = () => {
    incrementCartItemQuantity(id);
  };

  const handleDecrement = () => {
    decrementCartItemQuantity(id);
  };

  return (
    <li className="food-item-card" testid="foodItem">
      <img src={imageUrl} alt="food item" className="food-item-image" />
      <div className="food-item-info">
        <h3 className="food-item-name">{name}</h3>
        <p className="food-item-cost">₹ {cost}</p>
        <div className="food-item-rating">
          <FaStar className="star-icon text-primary" />
          <span className="rating-value">{rating}</span>
        </div>
        
        {quantity === 0 ? (
          <button className="btn-outline add-btn" onClick={handleAddToCart}>
            Add
          </button>
        ) : (
          <div className="quantity-controls">
            <button
              className="quantity-btn"
              onClick={handleDecrement}
              testid="decrement-count"
            >
              -
            </button>
            <span className="quantity-value" testid="active-count">
              {quantity}
            </span>
            <button
              className="quantity-btn"
              onClick={handleIncrement}
              testid="increment-count"
            >
              +
            </button>
          </div>
        )}
      </div>
    </li>
  );
};

export default FoodItem;