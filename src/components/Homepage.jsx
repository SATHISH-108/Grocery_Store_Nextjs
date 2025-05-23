"use client";
import Link from "next/link";

const Homepage = () => {
  return (
    <div className="w-screen h-[calc(100vh-56px)] flex items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="flex flex-col items-center justify-center text-center text-black px-4">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
          Fresh Grocery Delivered to Your Door
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-xl drop-shadow-md">
          Shop fresh vegetables, fruits, dairy, and more – all in one place.
          Fast delivery, unbeatable quality.
        </p>
        <Link href="/products">
          <button className="bg-green-600 hover:bg-green-700 text-white text-lg px-8 py-4 rounded-full transition duration-300 shadow-lg cursor-pointer">
            🛒 Start Shopping
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Homepage;
