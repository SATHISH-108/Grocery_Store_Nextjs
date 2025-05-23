"use client";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { IoReturnUpBackSharp } from "react-icons/io5";
import Link from "next/link";
const page = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "", //will store image URL string
  });
  const [imageFile, setImageFile] = useState(null);
  const { productId } = useParams();
  const router = useRouter();
  useEffect(() => {
    const getProduct = async () => {
      try {
        let response = await fetch(
          `http://localhost:3000/api/admin/products/${productId}`
        );
        let data = await response.json();
        data = data.product;
        setProduct({
          name: data.name,
          price: data.price,
          description: data.description,
          category: data.category,
          image: data.image,
        });
      } catch (error) {
        console.log(error);
      }
    };
    getProduct();
  }, [productId]);
  const editProductHandler = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("description", product.description);
    formData.append("price", product.price);
    formData.append("category", product.category);
    if (imageFile) {
      formData.append("image", imageFile);
    } else {
      formData.append("imageUrl", product.image); // keep existing image if not changed
    }
    const response = await fetch(
      `http://localhost:3000/api/admin/products/${productId}`,
      {
        method: "PUT",
        body: formData,
      }
    );
    let result = await response.json();
    if (response.ok) {
      toast.success("Product updated successfully");
      router.push("/admin/allproducts");
    } else {
      toast.error(result.error || "Failed to upload");
    }
  };
  return (
    <div className="flex flex-col items-center justify-evenly mt-3">
      <Link href="/admin/allproducts">
        <button className="mb-2 bg-blue-600 p-3 text-white rounded-md flex items-center justify-between w-48 cursor-pointer">
          <IoReturnUpBackSharp className="text-xl" />
          Back to allproducts
        </button>
      </Link>
      <form onSubmit={editProductHandler} className="border-1 p-8 rounded-2xl">
        <h1 className="text-2xl mb-6 text-center">Update Product</h1>
        <div className="flex items-start justify-evenly gap-2 mb-2">
          {/* NAME */}
          <div>
            <h1>NAME</h1>
            <input
              type="text"
              placeholder="ENTER NAME"
              className="bg-slate-200  rounded-md text-center w-full h-10"
              value={
                (product?.name[0]?.toUpperCase() || "") +
                (product?.name?.slice(1)?.toLowerCase() || "")
              }
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
            />
          </div>

          {/* DESCRIPTION */}
          <div>
            <h1>DESCRIPTION</h1>
            <textarea
              rows={4}
              className="bg-slate-200  rounded-md text-center w-full"
              placeholder="ENTER DESCRIPTION"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
            ></textarea>
          </div>
        </div>

        <div className="flex items-center justify-evenly gap-2 mb-3">
          {/* PRICE */}
          <div>
            <h1>PRICE</h1>
            <input
              type="number"
              placeholder="ENTER PRICE"
              className="bg-slate-200 rounded-md text-center h-10"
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
              className="bg-slate-200 rounded-md text-start h-10 "
              value={product.category}
              onChange={(e) =>
                setProduct({ ...product, category: e.target.value })
              }
            >
              <option value="">Select a category</option>
              <option value="vegetables">Vegetables</option>
              <option value="fruits">Fruits</option>
              <option value="milk & juice">Milk & Juice</option>
              <option value="kitchen">Kitchen</option>
              <option value="chicken & egg">Chicken & Egg</option>
            </select>
          </div>
        </div>

        {/* IMAGE */}
        <div>
          <input
            type="file"
            accept="image/*"
            className="bg-slate-200 mb-2 rounded-md text-center w-full h-10"
            onChange={(e) => setImageFile(e.target.files[0])}
          />
          {product.image && (
            <div className="flex items-center justify-evenly">
              <img
                src={product.image}
                alt="product"
                className="w-28 h-28 object-cover mt-2 rounded-xl"
              />
              <p className="text-red-500">Existing Image In DB*</p>
            </div>
          )}
        </div>

        <div>
          <button className="bg-blue-600 p-3 rounded-md text-white w-full mt-4 cursor-pointer">
            Edit / Update
          </button>
        </div>
      </form>
    </div>
  );
};

export default page;
