// find({}) => returns all the users which is existed in the DB
// findOne({email:user.email}) => returns the matched user details (single object) only

import DBConnection from "@/librabry/mongodb";
import UserModel from "@/models/user";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function GET() {
  await DBConnection();
  const users = await UserModel.find({});
  return NextResponse.json({ users });
}
export async function POST(request) {
  await DBConnection();
  const { name, email, password } = await request.json();
  const user = { name, email, password };
  if (!name && !email && !password) {
    return NextResponse.json(
      { message: "All fields are required" },
      { status: 400 }
    );
  } else if (!name) {
    return NextResponse.json({ message: "Name is required" }, { status: 400 });
  } else if (!email) {
    return NextResponse.json({ message: "Email is required" }, { status: 400 });
  } else if (!password) {
    return NextResponse.json(
      { message: "Password is required" },
      { status: 400 }
    );
  }

  const existingEmail = await UserModel.findOne({ email: user.email });
  // const existingName = await UserModel.findOne({ name: user.name });
  // if (existingEmail && existingName) {
  if (existingEmail) {
    return NextResponse.json(
      { message: "Email is already taken" },
      { status: 400 }
    );
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  //insert data into database
  // const newUser = new User();
  // await newUser.save()
  //or
  const users = await UserModel.create({ ...user, password: hashedPassword });

  return NextResponse.json(
    { users, message: "User registered successfully" },
    { status: 200 }
  );
}
