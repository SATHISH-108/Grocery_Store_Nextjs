"use client";
import React, { useState } from "react";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "react-toastify";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";

const CheckoutForm = ({ cartItems, total, setCartItems, setTotal }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    phoneNumber: "",
  });
  // console.log("cartItems_form", cartItems);
  // console.log("total_form", total);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !formData.name &&
      !formData.email &&
      !formData.address &&
      !formData.city &&
      !formData.state &&
      !formData.pincode &&
      !formData.country &&
      !formData.phoneNumber
    ) {
      toast.error("All fields are required");
    } else if (!formData.name) {
      toast.error("Name is required");
    } else if (!formData.email) {
      toast.error("email is required");
    } else if (!formData.address) {
      toast.error("address is required");
    } else if (!formData.city) {
      toast.error("city is required");
    } else if (!formData.state) {
      toast.error("state is required");
    } else if (!formData.pincode) {
      toast.error("pincode is required");
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      toast.error("Pincode must be a 6-digit number");
    } else if (!formData.country) {
      toast.error("country is required");
    } else if (!formData.phoneNumber) {
      toast.error("phoneNumber is required");
    } else if (!/^\d{10}$/.test(formData.phoneNumber)) {
      toast.error("Phone number must be a 10-digit number");
    } else {
      try {
        const response = await fetch(
          "http://localhost:3000/api/stripe/checkout-session",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ cartItems, total, formData }),
          }
        );
        if (!response.ok) {
          const errText = await response.text();
          // console.error("Stripe checkout failed", errText);
          toast.error("Payment session creation failed");
          return;
        }
        const data = await response.json();
        if (data.id) {
          const stripe = await stripePromise;
          stripe.redirectToCheckout({ sessionId: data.id });
        } else {
          alert("Stripe error: " + data.error);
        }
      } catch (error) {
        // console.error("Checkout error", error);
        toast.error("Unexpected error occurred.");
      }
    }
  };
  return (
    <div className="w-full bg-white border p-3 m-4 rounded-xl">
      <p className="text-xl">Contact Information</p>
      <form onSubmit={handleSubmit}>
        <div className="flex items-center justify-evenly mb-4">
          <div>
            <p>Full Name: </p>
            <input
              type="text"
              placeholder="Full Name"
              className="bg-gray-100 p-3 rounded-lg"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <div>
            <p>Email: </p>
            <input
              type="email"
              placeholder="Full Name"
              className="bg-gray-100 p-3 rounded-lg"
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
        </div>
        <div className="border-t mb-4">
          <p className="text-xl mb-3 mt-2">Shipping Address</p>
          {/* Address & city */}
          <div className="flex items-center justify-evenly">
            <div>
              <p>H NO: / Address</p>
              <input
                type="text"
                placeholder="ADDRESS"
                className="bg-gray-100 p-3 rounded-lg"
                onChange={(e) =>
                  setFormData({ ...formData, address: e.target.value })
                }
              />
            </div>
            <div>
              <p>City: </p>
              <input
                type="text"
                placeholder="CITY"
                className="bg-gray-100 p-3 rounded-lg"
                onChange={(e) =>
                  setFormData({ ...formData, city: e.target.value })
                }
              />
            </div>
          </div>
          {/* State & Pincode */}
          <div className="flex items-center justify-evenly">
            <div>
              <p>STATE: </p>
              <input
                type="text"
                className="bg-gray-100 p-3 rounded-lg"
                placeholder="STATE"
                onChange={(e) =>
                  setFormData({ ...formData, state: e.target.value })
                }
              />
            </div>
            <div>
              <p>PINCODE: </p>
              <input
                type="number"
                maxLength="6"
                className="bg-gray-100 p-3 rounded-lg"
                placeholder="PINCODE"
                onChange={(e) =>
                  setFormData({ ...formData, pincode: e.target.value })
                }
              />
            </div>
          </div>
          {/* Country & pincode */}
          <div className="flex items-center justify-evenly">
            <div>
              <p>COUNTRY: </p>
              <input
                type="text"
                className="bg-gray-100 p-3 rounded-lg"
                placeholder="COUNTRY"
                onChange={(e) =>
                  setFormData({ ...formData, country: e.target.value })
                }
              />
            </div>
            <div>
              <p>PHONE NUMBER:</p>
              <input
                type="number"
                maxLength="6"
                placeholder="ENTER NUMBER"
                className="bg-gray-100 p-3 rounded-lg"
                onChange={(e) =>
                  setFormData({ ...formData, phoneNumber: e.target.value })
                }
              />
            </div>
          </div>
        </div>
        {/* Card Payment (Stripe will render this) */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Card Information</h3>
          <div className="border border-gray-300 p-4 rounded bg-gray-50 text-center text-gray-500">
            <CardElement
              onReady={() => console.log("CardElement ready")}
              onChange={(e) => console.log("CardElement change:", e)}
              options={{ style: { base: { fontSize: "16px" } } }}
            />
          </div>
        </div>

        <input
          type="submit"
          value="Complete Order"
          className="bg-green-600 text-white text-lg w-full py-3 rounded hover:bg-green-700 cursor-pointer"
        />
      </form>
    </div>
  );
};

export default CheckoutForm;
