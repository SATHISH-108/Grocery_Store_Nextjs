import React from "react";
import { AddProduct, AdminSidebar } from "./index";
const admin = () => {
  return (
    <div className="flex items-center justify-evenly">
      <AdminSidebar />
      <AddProduct />
    </div>
  );
};

export default admin;
