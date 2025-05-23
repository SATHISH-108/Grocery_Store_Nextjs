"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { FaGithub, FaGoogle } from "react-icons/fa";
import Link from "next/link";
const register = () => {
  const [user, setUser] = useState({ name: "", email: "", password: "" });
  const router = useRouter();
  const registerHandler = async (e) => {
    e.preventDefault();
    let response = await fetch("http://localhost:3000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
    console.log("response", response);
    let data = await response.json();
    console.log("data", data);
    if (response.ok) {
      // if (response.ok && response.status === 200) {
      toast.success(data.message);
      setUser({ ...user, name: "", email: "", password: "" });
      console.log("Redirecting to login page");
      router.push("/login");
    } else {
      toast.error(data.message);
    }
  };
  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col items-center justify-center h-full border mt-24 p-4 rounded-2xl">
        <p className="text-xl font-semibold mb-6">Register</p>
        <form onSubmit={registerHandler}>
          <div className="mb-2 flex items-center justify-between w-full">
            <p>NAME</p>
            <input
              type="text"
              placeholder="ENTER NAME"
              value={user.name}
              className="bg-gray-200 p-2 text-center rounded-xl"
              onChange={(e) => setUser({ ...user, name: e.target.value })}
            />
          </div>
          <div className="mb-2 flex items-center justify-between w-full">
            <p>EMAIL</p>
            <input
              type="email"
              placeholder="ENTER EMAIL"
              value={user.email}
              className="bg-gray-200 p-2 text-center rounded-xl"
              onChange={(e) => setUser({ ...user, email: e.target.value })}
            />
          </div>
          <div className="mb-2 flex items-center justify-between w-full">
            <p>PASSWORD</p>
            <input
              type="password"
              placeholder="ENTER PASSWORD"
              className="bg-gray-200 p-2 text-center rounded-xl"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })}
            />
          </div>
          <input
            type="submit"
            value="Register"
            className="bg-blue-600 p-2 w-full text-white rounded-xl mt-3 mb-3 cursor-pointer"
          />
        </form>
        <p className="text-lg">
          You're already login?{" "}
          <Link href="/login" className="text-red-600 font-semibold ml-2">
            Login
          </Link>
        </p>
        <div className="flex flex-col items-center justify-evenly mt-4 w-full">
          <p className="mb-4">or register with</p>
          <div className="flex items-center justify-evenly w-60">
            <button onClick={() => signIn("github")} className="cursor-pointer">
              <FaGithub className="h-9 w-9" />
            </button>
            <button onClick={() => signIn("google")} className="cursor-pointer">
              <FaGoogle className="h-9 w-9" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default register;
