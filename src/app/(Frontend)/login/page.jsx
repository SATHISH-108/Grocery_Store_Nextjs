"use client";

import { getSession, signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import Link from "next/link";
import { FaGithub, FaGoogle } from "react-icons/fa";
import { useGlobalContext } from "@/Context/globalContext";
const login = () => {
  const [user, setUser] = useState({ email: "", password: "" });
  const router = useRouter();
  const { setUserDetails, userDetails } = useGlobalContext();
  const loginHandler = async (e) => {
    e.preventDefault();
    if (!user.email && !user.password) {
      toast.error("Email & password are required");
    } else if (!user.email) {
      toast.error("Email is required");
    } else if (!user.password) {
      toast.error("Pasword is required");
    }
    let response = await signIn("credentials", {
      email: user.email,
      password: user.password,
      redirect: false,
    });
    // console.log("response_login.js", response);
    if (response.ok && !response.error) {
      //method1
      // page will be reload and user will be stored in localstorage (without page load it is not storing immediately)
      // window.location.reload();
      const { user } = await getSession();
      console.log("login_user", user);
      //method2
      await localStorage.setItem("user", JSON.stringify(user));
      setUserDetails({
        ...userDetails,
        name: user.name,
        email: user.email,
        id: user.id,
        role: user.role,
        password: user.password,
      });
      toast.success("Login successfully");
      setUser({ ...user, email: "", password: "" });
      router.push("/");
    } else {
      toast.error("Invalid Credentials");
    }
  };
  return (
    <div className="flex items-center justify-center">
      <div className="flex flex-col items-center justify-center h-full border mt-24 p-4 rounded-2xl">
        <p className="text-xl font-semibold mb-6">Login</p>
        <form onSubmit={loginHandler}>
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
            value="Login"
            className="bg-blue-600 p-2 w-full text-white rounded-xl mt-3 mb-3 cursor-pointer"
          />
        </form>
        <p className="text-lg">
          New User?{" "}
          <Link href="/register" className="text-red-600 font-semibold ml-2">
            Register
          </Link>
        </p>
        <div className="flex flex-col items-center justify-evenly mt-8 w-full">
          <p className="mb-4">Or login with</p>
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
export default login;
