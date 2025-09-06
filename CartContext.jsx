import React, { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("cart")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(items));
  }, [items]);

  const add = (product, qty = 1) => {
    setItems((prev) => {
      const found = prev.find((p) => p.product === product._id || p.id === product.id);
      if (found) {
        return prev.map((p) =>
          p.product === (product._id || product.id)
            ? { ...p, qty: p.qty + qty }
            : p
        );
      }
      // normalize to server id field `product` when integrating with backend
      return [
        ...prev,
        {
          product: product._id || product.id,
          name: product.name,
          price: product.price,
          image: product.images?.[0] || product.image,
          qty,
        },
      ];
    });
  };

  const updateQty = (productId, qty) =>
    setItems((prev) => prev.map((p) => (p.product === productId ? { ...p, qty } : p)));

  const remove = (productId) => setItems((prev) => prev.filter((p) => p.product !== productId));

  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, updateQty, remove, clear, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}