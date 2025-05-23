"use client";

import { useState } from "react";
import { LuPlus, LuMinus } from "react-icons/lu";
import { toast } from "react-toastify";

const addProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);

  const addProductHandler = async (e) => {
    e.preventDefault();
    const { name, price, description, category, image } = product;
    setLoading(true);
    // if (!name || !price || !description || !category || !image) {
    //   toast.error("All fileds are required");
    // }

    const data = new FormData();
    data.append("name", product.name);
    data.append("price", product.price);
    data.append("description", product.description);
    data.append("category", product.category);
    data.append("image", product.image);

    try {
      const response = await fetch(
        `http://localhost:3000/api/admin/addproduct`,
        {
          method: "POST",
          body: data,
        }
      );
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      const result = await response.json();
      setLoading(false);
      if (result.success) {
        toast.success("Product added successfully");
        setProduct({
          ...product,
          name: "",
          price: "",
          description: "",
          category: "",
          image: null,
        });
      }
    } catch (error) {
      console.error("Error in recordHandler:", error);
      alert("Failed to add record, try again");
    }
  };
  return (
    <div className="flex flex-col items-center justify-evenly mt-10">
      <form onSubmit={addProductHandler} className=" border-1 p-10 rounded-2xl">
        <h1 className="text-2xl mb-4">Create New Product</h1>
        {/* NAME */}
        <div>
          <h1>NAME</h1>
          <input
            type="text"
            placeholder="ENTER NAME"
            className="bg-slate-200 mb-2 rounded-md text-center w-full h-10"
            value={
              (product?.name[0]?.toUpperCase() || "") +
              (product?.name?.slice(1)?.toLocaleLowerCase() || "")
            }
            onChange={(e) => setProduct({ ...product, name: e.target.value })}
          />
        </div>
        {/* DESCRIPTION */}
        <div>
          <h1>DESCRIPTION</h1>
          <textarea
            rows={4}
            className="bg-slate-200 mb-2 rounded-md text-center w-full"
            placeholder="ENTER DESCRIPTION"
            value={product.description}
            onChange={(e) =>
              setProduct({ ...product, description: e.target.value })
            }
          ></textarea>
        </div>
        <div className="flex items-center justify-evenly w-full mb-3">
          {/* PRICE */}
          <div>
            <h1>PRICE</h1>
            <input
              type="number"
              placeholder="ENTER PRICE"
              className="bg-slate-200 mb-2 rounded-md text-center h-10"
              value={product.price}
              onChange={(e) =>
                setProduct({ ...product, price: e.target.value })
              }
            />
          </div>
          {/* CATEGORY */}
          <div>
            <h1>CATEGORY</h1>
            <select
              className="bg-slate-200 mb-2 rounded-md text-start  h-10 ml-2 "
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
            >
              <option value="">Select a category</option>
              {/* <option value="" className="text-start">
                All
              </option> */}
              <option value="vegetables" className="text-start">
                Vegetables
              </option>
              <option value="fruits" className="text-start">
                Fruits
              </option>
              <option value="milk & juice" className="text-start">
                Milk & juice
              </option>
              <option value="kitchen" className="text-start">
                Kitchen
              </option>
              <option value="chicken & egg" className="text-start">
                chicken & egg
              </option>
            </select>
          </div>
        </div>

        {/* Image */}
        <div>
          <input
            type="file"
            className="bg-slate-200 mb-2 rounded-md text-center w-full h-10"
            onChange={(e) =>
              setProduct({ ...product, image: e.target.files[0] })
            }
          />
        </div>
        <div>
          <button className="bg-blue-600 p-3 rounded-md text-white w-full mt-4 cursor-pointer">
            {loading ? "Uploading..." : "Add Product"}
          </button>
        </div>
      </form>
    </div>
  );
};
export default addProduct;
