"use client";

import Link from "next/link";

const LogoutButton = () => {
  const logoutHandler = async () => {
    localStorage.removeItem("user");
  };
  return (
    <div className="flex flex-col items-center justify-evenly">
      <Link
        href="/api/auth/signout"
        onClick={logoutHandler}
        className="bg-red-500 p-2 rounded-lg  text-white"
      >
        Logout
      </Link>
    </div>
  );
};

export default LogoutButton;
