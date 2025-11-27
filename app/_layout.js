
import React, { useEffect } from "react";
import { Stack } from "expo-router";
import { signInAnonymously } from "firebase/auth";
import "../firebase"; 
import { auth } from "../firebase";
import { CartProvider } from "../context/CartContext";

export default function Layout() {
  useEffect(() => {
    signInAnonymously(auth)
      .then(() => console.log("Signed in anonymously"))
      .catch(err => console.log("Anon sign-in error:", err));
  }, []);

  return (
    <CartProvider>
      <Stack />
    </CartProvider>
  );
}
