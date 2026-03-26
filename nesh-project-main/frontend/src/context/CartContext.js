import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    console.error("useCart must be used within a CartProvider!");
    return { cart: [], addToCart: () => {}, getTotal: () => 0, clearCart: () => {} };
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // --- 1. ADD TO CART ---
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.product_id === product.product_id);
      if (existingItem) {
        return prevCart.map(item =>
          item.product_id === product.product_id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // --- 2. UPDATE QUANTITY (NEW!) ---
  const updateQuantity = (productId, amount) => {
    setCart((prevCart) => prevCart.map(item => {
      if (item.product_id === productId) {
        const newQuantity = item.quantity + amount;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  // --- 3. REMOVE FROM CART (NEW!) ---
  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter(item => item.product_id !== productId));
  };

  // --- 4. CALCULATE TOTAL ---
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = item.selling_price || item.price || 0;
      return total + (price * item.quantity);
    }, 0);
  };

  // --- 5. CLEAR CART ---
  const clearCart = () => {
    setCart([]);
  };

  return (
    // Make sure to export the new functions here at the bottom!
    <CartContext.Provider value={{ cart, addToCart, updateQuantity, removeFromCart, getTotal, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};