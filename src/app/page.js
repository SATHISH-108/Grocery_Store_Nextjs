import { redirect } from "next/navigation";
import { auth } from "./(Backend)/api/auth/[...nextauth]/route";
import { Admin } from "./(Frontend)/index";
import { Homepage } from "@/components/index";

const page = async () => {
  const session = await auth();
  console.log("session_homepage", session);
  if (!session) {
    return redirect("/login");
  }
  const { email, id, name, password, role } = session.user;

  return (
    <>
      {role === "user" && <Homepage />}
      {role === "admin" && <Admin />}
    </>
  );
};

export default page;
