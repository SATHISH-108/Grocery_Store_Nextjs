// ?. (optional chaining) to avoid crashing when cartItems is null or undefined
// ?? 0 (nullish coalescing) to ensure fallback to 0
// parentheses to wrap the whole expression properly

"use client";
import { useGlobalContext } from "@/Context/globalContext";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { MdDeleteOutline } from "react-icons/md";
const MyCartList = () => {
  const [subTotal, setSubTotal] = useState("");
  const { cartRemoveItem, clearCart, setCartItems, cartItems } =
    useGlobalContext();

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cartItems"));
    setCartItems(items);
  }, []);
  useEffect(() => {
    if (Array.isArray(cartItems)) {
      var total = cartItems?.reduce(
        (acc, item) => acc + item.price * item.quantity,
        0
      );
      setSubTotal(Number(total));
    } else {
      setSubTotal(0);
    }
  }, [cartItems]);
  // const total = cartItems.reduce(
  //   (acc, item) => acc + item.price * item.quantity,
  //   0
  // );
  const clearCartHandler = () => {
    if (confirm("Are you sure you want to clear the cart")) {
      clearCart();
    }
  };
  const cartIncrementHandler = (id) => {
    const item = cartItems.map((item) => {
      if (item._id === id) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    });
    console.log("item", item);
    setCartItems(item);
    localStorage.setItem("cartItems", JSON.stringify(item));
  };
  const cartDecrementHandle = (id) => {
    //map =>returns true
    //find=>returns item
    const item = cartItems
      .map((item) => {
        if (item._id === id) {
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          } else {
            // cartRemoveItem(id);
            return null;
          }
        }
        return item;
      })
      .filter((item) => item !== null);
    setCartItems(item);
    localStorage.setItem("cartItems", JSON.stringify(item));
  };
  return (
    <div className="flex flex-col h-screen">
      {(cartItems?.length ?? 0) < 1 ? (
        <center className="mt-12 ">
          <p className="text-red-600 text-xl">Cart is Empty </p>
          <Link href="/products">
            <button className="bg-green-500 p-3 text-white mt-10 cursor-pointer">
              Continue Shopping
            </button>
          </Link>
        </center>
      ) : (
        <div>
          {/* table -scrolling-vertically */}
          <div className="flex-1 overflow-y-auto p-4 pb-48">
            <table className="border text-sm min-w-full">
              <thead className="bg-gray-100  border h-13 sticky top-0 z-10 ">
                <tr>
                  <th className="border">Image</th>
                  <th className="border">Name</th>
                  <th className="border">Price * Quantity</th>
                  <th className="border">ProductTotal</th>
                  <th className="border">Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => {
                  const { _id, name, price, quantity, image } = item;
                  return (
                    <tr key={_id} className="border-b">
                      <td className="p-1 border font-semibold">
                        <img src={image} alt={name} className="h-15 w-15 " />
                      </td>
                      <td className="p-1 border font-semibold">{name}</td>
                      <td className="p-1 border font-semibold">
                        {quantity}*{price}
                      </td>
                      <td className="p-1 border font-semibold">
                        {quantity * price} /-
                      </td>

                      <td className="flex items-center justify-center gap-2 p-2 mt-2 ">
                        <p
                          className="text-2xl  bg-blue-600 text-white rounded-full p-1 w-8  text-center cursor-pointer "
                          onClick={() => cartIncrementHandler(_id)}
                        >
                          +
                        </p>
                        <MdDeleteOutline
                          className="text-red-600 text-3xl cursor-pointer "
                          onClick={() => cartRemoveItem(_id)}
                        />
                        <p
                          className="text-2xl  bg-red-600 text-white rounded-full p-1 w-8 text-center cursor-pointer"
                          onClick={() => cartDecrementHandle(_id)}
                        >
                          -
                        </p>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Fixed bottom total section */}
          <div className="bg-gray-100 fixed bottom-3 p-2 flex flex-col items-center justify-between w-full max-h-52">
            <div className="text-center w-full border p-2 m-4">
              <p className="text-xl">
                Sub Total : $
                <span className="text-green-600 font-semibold text-xl">
                  {subTotal || (0).toFixed(2)}
                </span>
              </p>
            </div>
            <div className="flex items-center justify-evenly w-full">
              <button
                className="text-red-600 px-4 py-2 rounded-lg text-xl cursor-pointer"
                onClick={clearCartHandler}
              >
                Empty Cart
              </button>
              <button className="bg-violet-500 p-2 rounded-lg text-white cursor-pointer">
                <Link href="/checkout">Continue to Checkout</Link>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyCartList;
