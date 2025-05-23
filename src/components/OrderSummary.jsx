"use client";
import { useEffect, useState } from "react";
import { PROMO_CODES } from "@/utiles/promoCodes";
const OrderSummary = ({
  total,
  setTotal,
  cartItems,
  setCartItems,
  subTotal,
  setSubTotal,
}) => {
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [promoError, setPromoError] = useState({ message: "" });
  const [discount, setDiscount] = useState({ discount: "", percentage: "" });
  const [activePromoCode, setActivePromoCode] = useState({
    activePromoCode: "",
    status: false,
  });

  useEffect(() => {
    const items = JSON.parse(localStorage.getItem("cartItems"));
    setCartItems(items);
  }, []);

  const applyPromoHandler = () => {
    const percentage = Number(PROMO_CODES[promoInput.toUpperCase()]);
    // const promocode = PROMO_CODES[promoInput];
    if (percentage) {
      // const discount = total * (percentage / 100);
      const discount = (subTotal * percentage) / 100;
      setPromoApplied(true);
      setDiscount({
        ...discount,
        discount: discount.toFixed(2),
        percentage: percentage,
      });
      setPromoError({ ...promoError, message: "" });
      setActivePromoCode({
        ...activePromoCode,
        activePromoCode: promoInput,
        status: true,
      });
    }
    if (!percentage) {
      setActivePromoCode({
        ...activePromoCode,
        activePromoCode: "",
        status: false,
      });
      setPromoError({ ...promoError, message: "Invalid Promo Code" });
      setPromoApplied(false);
    }
  };
  const clearPromoHandler = () => {
    setPromoApplied(false);
    setPromoInput("");
    setPromoError({ ...promoError, message: "" });
    setDiscount({ discount: 0, percentage: 0 });
    setActivePromoCode({
      ...activePromoCode,
      activePromoCode: "",
      status: false,
    });
  };

  const subTotalNumber = cartItems.reduce(
    (acc, item) => acc + item.quantity * item.price,
    0
  );
  //   const gst = total * 0.18; // 18/100 = 0.18 // 6/100 = 0.06 //or
  // syntax :=>  const gst = subTotalNumber * (GST percentage/100) don't write like this every click will give diff amount
  const gst = Number(((subTotalNumber * 18) / 100).toFixed(2));
  var finalTotal = (subTotalNumber + gst - discount.discount).toFixed(2);
  useEffect(() => {
    setSubTotal(Number(subTotalNumber));
    setTotal(Number(finalTotal));
  }, [subTotal, discount]);
  return (
    <div className="flex flex-col items-center justify-between p-4 border rounded-xl m-3 w-full bg-white">
      {/* Order summary */}
      <div className="flex flex-col items-center justify-between w-full mb-5">
        <p className="text-2xl">Order summary</p>
        {cartItems.map((item) => {
          const { _id, name, price, quantity, image } = item;
          return (
            <div key={_id} className="flex items-center justify-around w-full">
              <img src={image} alt={name} className="h-15 w-15 rounded-xl" />
              <p className="font-semibold text-md">{name}</p>
              <div>
                <p>Quantity : {quantity}</p>
                <p>{`${price}* ${quantity} = $${price * quantity}`}</p>
              </div>
            </div>
          );
        })}
      </div>
      {/* Promo Code */}
      <div className="flex items-center justify-between w-full mb-4">
        <div>
          <input
            type="text"
            placeholder="ADD PROMO CODE"
            value={promoInput.toUpperCase()}
            className="bg-gray-200 h-12 rounded-md text-center max-w-full"
            onChange={(e) => setPromoInput(e.target.value)}
          />
          {promoError.message && (
            <p className="text-red-600 text-lg">{promoError.message}</p>
          )}
          {activePromoCode.status && (
            <p className="text-green-600 text-lg">
              Active promo code: {activePromoCode.activePromoCode}
            </p>
          )}
        </div>
        <div>
          <button
            className="bg-blue-600 p-3 text-white rounded-lg mr-4 "
            onClick={applyPromoHandler}
          >
            Apply
          </button>
          <button
            className="bg-gray-500 p-3 text-white rounded-lg"
            onClick={clearPromoHandler}
          >
            Clear
          </button>
        </div>
      </div>
      <p className="border-b w-full h-12 flex items-center justify-between border-t">
        Subtotal <span>${subTotal}</span>
      </p>

      {promoApplied && (
        <p className="border-b w-full h-10 flex items-center justify-between">
          {`Discount applied (${discount.percentage}%)`}
          <span>-{discount.discount}</span>
        </p>
      )}
      <p className="border-b w-full h-10 flex items-center justify-between">
        GST Tax (18%) <span>+{gst}</span>
      </p>
      <p className="font-bold text-2xl  w-full h-10 flex items-center justify-between">
        Total <span>${`${total}`}</span>
      </p>
    </div>
  );
};

export default OrderSummary;
