"use client";
import { getSession } from "next-auth/react";
import { useContext, createContext, useState, useEffect } from "react";
import React from "react";

export const AppContext = createContext();
export const useGlobalContext = () => {
  return useContext(AppContext);
};

const GlobalContext = ({ children }) => {
  const [userDetails, setUserDetails] = useState({
    name: "",
    email: "",
    id: "",
    password: "",
    role: "",
  });
  const [quantity, setQuantity] = useState(0);
  const [cartItems, setCartItems] = useState(() => {
    if (typeof window !== "undefined") {
      const storedCart = localStorage.getItem("cartItems");
      if (storedCart && storedCart !== "undefined") {
        return JSON.parse(storedCart);
      }
    }
    return [];
  });
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchSession = async () => {
      const session = await getSession();
      if (session && session.user) {
        const user = session.user;
        console.log("session_global", session);
        console.log("user_global", user);
        localStorage.setItem("user", JSON.stringify(user));
        setUserDetails({
          name: user.name,
          email: user.email,
          role: user.role,
          id: user.id,
          password: user.password,
        });
      }
      setLoading(false);
    };
    fetchSession();
  }, []);

  const addToCart = (product, quantity) => {
    // console.log("product", product, "quantity", quantity);
    const items = Array.isArray(cartItems) ? cartItems : [];
    const existingProduct = items.find((item) => item._id === product._id);
    // console.log("existingProduct", existingProduct);
    if (existingProduct) {
      setCartItems((prev) =>
        prev.map((item) => {
          if (item._id === product._id) {
            //existing items(multiple times is there in cartItems) those items only comes under this block of code
            // console.log("item", item);
            // console.log("quantity", quantity); // If item inserted more than one time, then show last quantity when last time insert item to cartItems[].
            return { ...item, quantity: item.quantity + quantity };
          }
          return item;
        })
      );
    } else {
      setCartItems([...items, { ...product, quantity }]);
    }
  };

  //MyCode
  // const addToCart = (product, quantity) => {
  //   const existingProduct = cartItems.find((item) => item._id === product._id);
  //   if (existingProduct) {
  //     const newCartItems = cartItems.map((item) => {
  //       if (item.id === product.id) {
  //         return { ...item, quantity: item.quantity + quantity };
  //       }
  //       return item;
  //     });
  //     setCartItems(newCartItems);
  //   } else {
  //     setCartItems([...cartItems, { ...product, quantity }]);
  //   }
  //   console.log("cartItems", cartItems);
  // };

  //another method
  //  const addToCart = (product, quantity) => {
  //   const existing = cartItems.find((item) => item._id === product._id);
  //   if (existing) {
  //     setCartItems((prev) =>
  //       prev.map((item) =>
  //         item._id === product._id
  //           ? { ...item, quantity: item.quantity + quantity }
  //           : item
  //       )
  //     );
  //   } else {
  //     setCartItems([...cartItems, { ...product, quantity }]);
  //   }
  // };

  const cartRemoveItem = (id) => {
    const filteredItems = cartItems.filter((item) => item._id !== id);
    console.log(filteredItems);
    setCartItems(filteredItems);
    localStorage.setItem("cartItems", JSON.stringify(filteredItems));
  };
  const clearCart = () => {
    localStorage.clear();
    setCartItems([]);
  };
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  // ✅ Prevent rendering children until session is checked
  if (loading) return null;
  return (
    <div>
      <AppContext.Provider
        value={{
          userDetails,
          setUserDetails,
          quantity,
          setQuantity,
          cartItems,
          setCartItems,
          addToCart,
          showCart,
          setShowCart,
          cartRemoveItem,
          clearCart,
        }}
      >
        {children}
      </AppContext.Provider>
    </div>
  );
};

export default GlobalContext;
