import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState([]);

  // load from storage once
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("cartItems") || "[]");
    setItems(stored);
  }, []);

  // persist to storage whenever items change
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(items));
    window.dispatchEvent(new Event("cart-updated"));
  }, [items]);

  const addItem = (item, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((p) => p.title === item.title);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = {
          ...next[idx],
          quantity: (next[idx].quantity || 1) + quantity,
        };
        return next;
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const updateQuantity = (title, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.title === title
            ? { ...item, quantity: Math.max(1, (item.quantity || 1) + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (title) => {
    setItems((prev) => prev.filter((item) => item.title !== title));
  };

  const clearCart = () => setItems([]);

  const derived = useMemo(() => {
    const subtotal = items.reduce((sum, item) => {
      const priceNumber = parseFloat(String(item.price || "0").replace("$", ""));
      return sum + priceNumber * (item.quantity || 1);
    }, 0);
    const distinctCount = items.length;
    const totalQuantity = items.reduce((sum, item) => sum + (item.quantity || 1), 0);
    return { subtotal, distinctCount, totalQuantity };
  }, [items]);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        derived,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

