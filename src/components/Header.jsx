"use client";
import { useGlobalContext } from "@/Context/globalContext";
import { FaUser } from "react-icons/fa";
import { LoginButton, LogoutButton } from "./index";
import { FaShoppingCart } from "react-icons/fa";
import { useEffect, useState } from "react";
import Link from "next/link";
const Header = () => {
  const { userDetails, setUserDetails, cartItems } = useGlobalContext();
  const [cartOpen, setCartOpen] = useState(false);
  useEffect(() => {
    const storedUserStr = localStorage.getItem("user");
    if (storedUserStr && storedUserStr !== "undefined") {
      try {
        const storedUser = JSON.parse(storedUserStr);

        setUserDetails({
          id: storedUser.id,
          name: storedUser.name,
          email: storedUser.email,
          role: storedUser.role,
          password: storedUser.password,
        });
      } catch (error) {
        console.log(error);
      }
    }
    setCartOpen(true);
  }, []);
  return (
    <div className="bg-black text-white flex items-center justify-evenly h-14">
      <div>
        {userDetails.name && (
          <div className="flex items-center justify-evenly gap-x-2 p-2">
            <FaUser className="text-white text-2xl" />
            <p className="text-xl text-white">{userDetails.name}</p>
          </div>
        )}
      </div>

      <div className="flex items-center justify-evenly gap-10">
        <Link href="/products">Products</Link>
        <Link href="/checkout">Checkout</Link>
      </div>
      <div className="flex items-center justify-evenly gap-10">
        {cartOpen && (
          <button className=" text-white cursor-pointer ">
            <div className="relative">
              <p className="bg-blue-600 text-white rounded-full absolute -top-2 right-2 text-md w-5 h-5 ">
                {cartItems?.length || 0}
              </p>
              <FaShoppingCart className="text-3xl text-white" />
            </div>
          </button>
        )}
        <button>
          <LogoutButton />
        </button>
      </div>
    </div>
  );
};

export default Header;
