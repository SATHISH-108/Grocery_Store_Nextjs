//ProductDetails page (single product page) for url path i wrote file name like product/productId
// http://localhost:3000/product/6826453ed726027b3765f82f
"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import Link from "next/link";
import { useGlobalContext } from "@/Context/globalContext";
import { FaShoppingCart } from "react-icons/fa";
import { CartDrawer } from "@/components/index";
import { toast } from "react-toastify";
const product = () => {
  const [product, setProduct] = useState("");
  const [loading, setLoading] = useState(true);
  const { productId } = useParams();
  const { quantity, setQuantity, addToCart, showCart, setShowCart, cartItems } =
    useGlobalContext();
  useEffect(() => {
    const getProductDetails = async () => {
      setLoading(true);
      try {
        let response = await fetch(
          `http://localhost:3000/api/admin/products/${productId}`
        );
        let data = await response.json();
        setProduct(data.product);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    getProductDetails();
  }, [productId]);
  const { _id, name, category, description, image, price } = product;
  const addToCartHandler = () => {
    if (product && quantity > 0) {
      addToCart(product, quantity);
      setQuantity(0);
      toast.success("Item added to cart");
    }
  };
  const myCartHandler = () => {
    setShowCart(!showCart);
    // console.log("showCart_status", showCart);
  };
  return (
    <div>
      {loading ? (
        <center className="mt-10">
          <p className="font-semibold text-xl text-red-500">Loading...</p>
        </center>
      ) : (
        <div className="flex flex-col items-center justify-between gap-y-10 h-full">
          <div className="max-w-7xl mx-auto mt-10 p-5 border shadow space-y-4 mr-6 ml-6  w-230 rounded-xl">
            {/* Back Button */}
            <button className="cursor-pointer bg-blue-500 p-2 rounded-md text-white mb-3">
              <Link
                href="/products"
                className=" flex items-center justify-around"
              >
                <IoIosArrowRoundBack className="text-xl" /> Back
              </Link>
            </button>

            <div className="flex items-center justify-around">
              {/* Prouct-Image */}
              <div>
                <img
                  src={image}
                  alt={name}
                  className="h-68 w-full rounded-md object-cover"
                />
                <p className="text-lg font-semibold text-green-600">${price}</p>
                <p className="text-sm text-gray-500">Category: {category}</p>
              </div>
              {/* Product-Content */}
              <div className="max-w-md">
                <h1 className="text-2xl font-bold mb-4">{name}</h1>
                <p className="text-gray-600">{description}</p>
                {/* Quantity */}
                <div className="flex items-center justify-evenly w-50 mt-4">
                  <p>Quantity : </p>
                  <button
                    className="bg-blue-600 p-2 rounded-md text-white"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </button>
                  <p className="text-xl font-semibold">{quantity}</p>
                  <button
                    className="bg-blue-600 p-2 rounded-md text-white"
                    onClick={() => {
                      if (quantity > 0) {
                        setQuantity(quantity - 1);
                      }
                    }}
                  >
                    -
                  </button>
                </div>
                <button
                  className="text-md bg-blue-600 p-2 rounded-md text-white mt-3 mb-3 cursor-pointer"
                  onClick={addToCartHandler}
                >
                  Add to cart
                </button>
              </div>
            </div>
          </div>
          <CartDrawer />
          <div className="fixed bottom-0 bg-gray-100 bottom w-full text-center p-4 flex items-center justify-start ml-10">
            <button
              className="bg-orange-400 text-white px-6 py-3 rounded-2xl  w-35 cursor-pointer flex items-center justify-between"
              onClick={myCartHandler}
            >
              <div className="relative">
                <p className="bg-blue-600 text-white rounded-full absolute -top-2 right-2 text-md w-5 h-5 ">
                  {cartItems?.length || 0}
                </p>
                <FaShoppingCart className="text-3xl text-white" />
              </div>

              <p>My Cart</p>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
export default product;
