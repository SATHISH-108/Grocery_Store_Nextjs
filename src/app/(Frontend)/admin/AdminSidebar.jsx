"use client";
import React from "react";
import { IoMdAdd } from "react-icons/io";
import Link from "next/link";
const AdminSidebar = () => {
  return (
    <div className="flex flex-col items-start">
      <div className="text-xl bg-slate-200 p-3 rounded-xl cursor-pointer mb-4 text-center flex items-center">
        <IoMdAdd className="h-8 w-8" /> &nbsp;
        <h1>New Product</h1>&nbsp;
        <span className="text-red-500">(Admin)</span>
      </div>
      <Link
        className="text-xl bg-slate-200 p-3 rounded-xl cursor-pointer"
        href="/admin/allproducts"
      >
        All Products <span className="text-red-500">(Admin)</span>
      </Link>
    </div>
  );
};

export default AdminSidebar;
