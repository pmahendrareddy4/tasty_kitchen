import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import emptyCartImg from '../assets/empty-cart.png';
import { FaCheckCircle } from 'react-icons/fa';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CartItem from '../components/CartItem';
import { CartContext } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cartList, removeAllCartItems } = useContext(CartContext);
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);

  const totalOrderCost = cartList.reduce(
    (acc, item) => acc + item.cost * item.quantity,
    0
  );

  const placeOrder = () => {
    setIsOrderPlaced(true);
    removeAllCartItems();
  };

  const renderEmptyCartView = () => (
    <div className="empty-cart-container">
      <img
        src={emptyCartImg}
        alt="empty cart"
        className="empty-cart-image"
      />
      <h1 className="empty-cart-heading">No Order Yet!</h1>
      <p className="empty-cart-description">
        Your cart is empty. Add something from the menu.
      </p>
      <Link to="/">
        <button className="btn-primary">Order Now</button>
      </Link>
    </div>
  );

  const renderPaymentSuccessView = () => (
    <div className="payment-success-container animate-fade-in">
      <FaCheckCircle className="success-icon" />
      <h1 className="success-heading">Payment Successful</h1>
      <p className="success-description">
        Thank you for ordering. Your payment is successfully completed.
      </p>
      <Link to="/">
        <button className="btn-primary">Go To Home Page</button>
      </Link>
    </div>
  );

  const renderCartItemsView = () => (
    <div className="cart-content-container">
      <div className="cart-headers desktop-only">
        <p className="header-item header-item-wide">Item</p>
        <p className="header-item">Quantity</p>
        <p className="header-item header-item-right">Price</p>
      </div>
      <ul className="cart-list">
        {cartList.map((item) => (
          <CartItem key={item.id} cartItem={item} />
        ))}
      </ul>
      <div className="cart-summary">
        <h2 className="order-total-label">Order Total:</h2>
        <div className="total-cost-container">
          <p className="total-cost" testid="total-price">
            ₹ {totalOrderCost}
          </p>
          <button className="btn-primary place-order-btn" onClick={placeOrder}>
            Place Order
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <Header />
      <main className="main-content cart-main">
        <div className="container cart-container">
          {isOrderPlaced
            ? renderPaymentSuccessView()
            : cartList.length === 0
            ? renderEmptyCartView()
            : renderCartItemsView()}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Cart;