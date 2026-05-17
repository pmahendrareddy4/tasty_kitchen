import React, { useContext } from 'react';
import { FiX } from 'react-icons/fi';
import { CartContext } from '../context/CartContext';
import './CartItem.css';

const CartItem = ({ cartItem }) => {
  const { id, name, imageUrl, cost, quantity } = cartItem;
  const {
    removeCartItem,
    incrementCartItemQuantity,
    decrementCartItemQuantity,
  } = useContext(CartContext);

  const handleRemove = () => {
    removeCartItem(id);
  };

  const handleIncrement = () => {
    incrementCartItemQuantity(id);
  };

  const handleDecrement = () => {
    decrementCartItemQuantity(id);
  };

  return (
    <li className="cart-item" testid="cartItem">
      <div className="cart-item-desktop-mobile-container">
        <div className="cart-item-info">
          <img src={imageUrl} alt={name} className="cart-item-image" />
          <div className="cart-item-details-mobile">
            <h3 className="cart-item-name">{name}</h3>
            <p className="cart-item-price-mobile">₹ {cost * quantity}</p>
          </div>
        </div>

        <div className="cart-item-quantity-control">
          <button
            className="quantity-btn"
            onClick={handleDecrement}
            testid="decrement-quantity"
          >
            -
          </button>
          <span className="quantity-value" testid="item-quantity">
            {quantity}
          </span>
          <button
            className="quantity-btn"
            onClick={handleIncrement}
            testid="increment-quantity"
          >
            +
          </button>
        </div>

        <div className="cart-item-price-desktop">
          <p className="cart-item-total">₹ {cost * quantity}</p>
          <button className="remove-btn" onClick={handleRemove}>
            <FiX size={20} />
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartItem;