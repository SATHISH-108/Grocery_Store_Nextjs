"use client";
import { useGlobalContext } from "@/Context/globalContext";
import MyCartList from "./MyCartList";

export default function CartDrawer() {
  const { showCart, setShowCart } = useGlobalContext();
  return (
    <div
      className={`fixed top-0 right-0 h-full w-150 bg-white shadow-lg transform transition-transform duration-300 z-50 ${
        showCart ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-bold">My Cart</h2>
        <button onClick={() => setShowCart(false)}>✖</button>
      </div>
      <MyCartList />
    </div>
  );
}
