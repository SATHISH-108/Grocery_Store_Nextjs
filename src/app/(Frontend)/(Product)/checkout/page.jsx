"use client";
import { CheckoutForm, OrderSummary } from "@/components/index";
import { useEffect, useState } from "react";
import Link from "next/link";

const page = () => {
  const [cartItems, setCartItems] = useState([]);
  const [subTotal, setSubTotal] = useState("");
  const [total, setTotal] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let items = JSON.parse(localStorage.getItem("cartItems"));
    setCartItems(items);
    if (cartItems) {
      setLoading(false);
    }
  }, []);

  return (
    <>
      {loading ? (
        <center className="mt-10">
          <p className="text-red-600 text-lg font-semibold">Loading...</p>
        </center>
      ) : cartItems?.length > 0 ? (
        <div className="flex items-center justify-evenly m-5 bg-gray-100">
          <OrderSummary
            cartItems={cartItems}
            setCartItems={setCartItems}
            total={total}
            setTotal={setTotal}
            subTotal={subTotal}
            setSubTotal={setSubTotal}
          />
          <CheckoutForm cartItems={cartItems} total={total} />
        </div>
      ) : (
        <center>
          <p className="text-xl font-semibold text-red-600 mt-10 mb-4">
            There is no items in cart..
          </p>
          <Link
            href="/products"
            className="bg-green-600 p-3 text-white rounded-xl"
          >
            continue with shopping
          </Link>
        </center>
      )}
    </>
  );
};

export default page;
