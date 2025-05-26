"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import product from "../product/[productId]/page";

const products = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [sortOption, setSortOption] = useState("none");

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/admin/addproduct");
        const data = await res.json();
        setProducts(data.products);
        setLoading(false);
      } catch (error) {
        console.log(error);
      }
    };
    getProducts();
  }, []);

  //  unique categories in an Array => ['chicken & egg', 'fruits', 'kitchen', 'vegetables']
  const categories = Array.from(
    new Set((products || []).map((product) => product.category))
  ).sort();

  // Filter products based on selected category
  // const filteredProducts =
  //   selectedCategory === "all"
  //     ? products
  //     : products.filter((product) => product.category === selectedCategory);

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchInput.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === "lowToHigh") return a.price - b.price;
      if (sortOption === "highToLow") return b.price - a.price;
      return 0;
    });
  return (
    <>
      {loading ? (
        <center className="text-xl text-red-500 mt-10 font-semibold">
          Loading...
        </center>
      ) : (
        <div className="p-4 space-y-6">
          <div className="flex items-center justify-around">
            <input
              type="seach"
              placeholder="Search by name..."
              className="bg-gray-200 p-3 text-center rounded-xl w-96"
              onChange={(e) => setSearchInput(e.target.value)}
            />
            <div className="flex items-center justify-center gap-5">
              <label className=" font-semibold">Sort by Price: </label>
              <select
                value={sortOption}
                className="bg-gray-200 h-12 rounded-xl w-80"
                onChange={(e) => setSortOption(e.target.value)}
              >
                <option value="none">None</option>
                <option value="lowToHigh">Low to high</option>
                <option value="highToLow">High to Low</option>
              </select>
            </div>
          </div>
          <h1 className="text-2xl font-semibold">Shop by Category</h1>

          {/* Category Buttons => All & Other categories*/}
          <div className="flex items-center justify-center gap-5 flex-wrap mb-4">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-md border cursor-pointer ${
                selectedCategory === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100"
              }`}
            >
              All
            </button>

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md border capitalize cursor-pointer ${
                  selectedCategory === category
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center text-red-500 text-xl font-semibold mt-10">
              No products found for "{searchInput}"
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {filteredProducts.map((product) => {
                const { _id, image, name, price } = product;
                return (
                  <div key={_id} className="border rounded-xl p-2 ">
                    <img
                      src={image}
                      className="h-32 w-full object-cover rounded-2xl"
                      alt={name}
                    />
                    <h3 className="font-semibold mt-2">{name}</h3>
                    <p>${price}</p>
                    <Link
                      href={`/product/${_id}`}
                      className="text-blue-600 underline"
                    >
                      More Info
                    </Link>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default products;
