import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartList, setCartList] = useState(() => {
    const localData = localStorage.getItem('cartData');
    return localData ? JSON.parse(localData) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartData', JSON.stringify(cartList));
  }, [cartList]);

  const addCartItem = (product) => {
    setCartList((prevList) => {
      const existingItem = prevList.find((item) => item.id === product.id);
      if (existingItem) {
        return prevList.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + product.quantity }
            : item
        );
      }
      return [...prevList, product];
    });
  };

  const removeCartItem = (id) => {
    setCartList((prevList) => prevList.filter((item) => item.id !== id));
  };

  const incrementCartItemQuantity = (id) => {
    setCartList((prevList) =>
      prevList.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrementCartItemQuantity = (id) => {
    setCartList((prevList) => {
      const itemToDecrement = prevList.find((item) => item.id === id);
      if (itemToDecrement && itemToDecrement.quantity > 1) {
        return prevList.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        );
      } else {
        return prevList.filter((item) => item.id !== id);
      }
    });
  };

  const removeAllCartItems = () => {
    setCartList([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartList,
        addCartItem,
        removeCartItem,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
        removeAllCartItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};