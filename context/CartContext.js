// context/CartContext.js
import React, { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]); // { id, nome, preco, imagem, size, qty }

  function addToCart(product, size = "M") {
    // para este trabalho queremos fixar o item (não somar qty) — porém vamos permitir múltiplos
    const item = { id: product.id, nome: product.nome, preco: Number(product.preco || 0), imagem: product.imagem || product.image || "", size };
    setItems(prev => [...prev, item]);
  }

  function clearCart() {
    setItems([]);
  }

  const total = items.reduce((s, it) => s + (it.preco || 0), 0);

  return (
    <CartContext.Provider value={{ items, addToCart, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
