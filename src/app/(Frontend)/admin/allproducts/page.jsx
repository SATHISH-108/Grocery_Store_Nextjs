//updating and adding image with publice folder upload (short, clean, and simple)
//cloudinary => Usually long image url but CDN url
//Base64 strung (image) => very long string (long image url) (Not recommended)

"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MdDelete, MdEdit } from "react-icons/md";
import Link from "next/link";
import { toast } from "react-toastify";
const allproducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  console.log("products", products);
  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        let response = await fetch(
          "http://localhost:3000/api/admin/addproduct"
        );
        let data = await response.json();
        setLoading(false);
        setProducts(data.products);
      } catch (error) {
        console.log(error);
      }
    };
    getProducts();
  }, []);
  const deleteProductHandler = async (id) => {
    console.log("delete_id", id);
    let response = await fetch(
      `http://localhost:3000/api/admin/products/${id}`,
      {
        method: "DELETE",
      }
    );
    let data = await response.json();
    // console.log("response_delete", response);
    // console.log("delete_data", data);
    if (response.ok && response.status === 200) {
      toast.success(data.message);
    }
    const filteredProducts = products.filter((product) => product._id !== id);
    setProducts(filteredProducts);
  };
  return (
    <div>
      {loading ? (
        <center className="mt-10">
          <h1 className="text-xl text-red-500 ">Loading...</h1>
        </center>
      ) : products.length === 0 ? (
        <div className="text-center mt-10">
          <h1 className="text-xl text-red-500">
            No Products are there in the List..
          </h1>
        </div>
      ) : (
        <div className="flex flex-wrap items-start justify-evenly">
          {products.map((item) => {
            const { _id, name, price, image, description, category } = item;
            return (
              <div key={_id} className="bg-slate-200 p-4 rounded-xl m-4">
                <Image
                  src={image}
                  alt="image"
                  width={200}
                  height={130}
                  className="rounded-2xl mb-4"
                />
                <h1>NAME : {name}</h1>
                <h1 className="max-w-56">DESCRIPTION : {description}</h1>
                <h1>PRICE : ${price}</h1>
                <h1>CATEGORY : {category}</h1>
                <div className="bg-slate-100 flex items-center justify-evenly h-10 mt-3">
                  <button
                    className="cursor-pointer"
                    onClick={() => deleteProductHandler(_id)}
                  >
                    <MdDelete className="h-8 w-8 text-red-600" />
                  </button>
                  <Link href={`/admin/edit-product/${_id}`}>
                    <button className="cursor-pointer">
                      <MdEdit className="h-8 w-8 text-red-600" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default allproducts;
