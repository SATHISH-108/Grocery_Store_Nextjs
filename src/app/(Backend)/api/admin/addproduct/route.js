// We'll store uploaded images as public folder upload

//updating and adding image with publice folder upload (short, clean, and simple) (recommended)
//cloudinary => Usually long image url but CDN url
//Base64 strung (image) => very long string (long image url) (Not recommended)

//for POST and GET

import DBConnection from "@/librabry/mongodb";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";
import ProductModel from "@/models/product";

export async function GET() {
  try {
    await DBConnection();
    const products = await ProductModel.find({});
    return NextResponse.json({ products });
  } catch (error) {
    console.log(error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
export async function POST(request) {
  await DBConnection();
  try {
    const data = await request.formData();

    // const heading = data.get("heading");
    const name = data.get("name");
    const price = data.get("price");
    const description = data.get("description");
    const category = data.get("category");
    const image = data.get("image");
    if (!image) {
      throw new Error("No image file provided");
    }
    const bufferData = await image.arrayBuffer();

    const buffer = Buffer.from(bufferData);
    const imagePath = path.join(process.cwd(), "public", "uploads", image.name);

    await writeFile(imagePath, buffer);
    // Save product with image relative path
    const newProduct = new ProductModel({
      //   heading: heading,
      name: name,
      price: Number(price),
      description: description,
      category: category,
      image: `/uploads/${image.name}`, // Store relative path
    });
    await newProduct.save();
    return NextResponse.json(
      {
        response: "Successfully Uploaded",
        success: true,
      },
      { status: 201 }
    );
  } catch (error) {
    console.log("Error in POST /api/admin/add-product:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
