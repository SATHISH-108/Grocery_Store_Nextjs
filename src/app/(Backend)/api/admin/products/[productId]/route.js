//updating and adding image with publice folder upload (short, clean, and simple)
//cloudinary => Usually long image url but CDN url
//Base64 strung (image) => very long string (long image url) (Not recommended)
import DBConnection from "@/librabry/mongodb";
import ProductModel from "@/models/product";
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { v4 as uuidv4 } from "uuid";

// GET Product by ID
export async function GET(request, context) {
  await DBConnection();
  const productId = context.params.productId;

  const product = await ProductModel.findById(productId);
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json({ product });
}

// PUT (Update) Product
export async function PUT(request, context) {
  await DBConnection();
  const productId = context.params.productId;
  try {
    const formData = await request.formData();
    const name = formData.get("name");
    const price = formData.get("price");
    const description = formData.get("description");
    const category = formData.get("category");
    let imageUrl = formData.get("imageUrl"); // existing image
    const imageFile = formData.get("image");
    if (imageFile && imageFile.name) {
      const bytes = await imageFile.arrayBuffer();
      const buffer = Buffer.from(bytes);
      const ext = path.extname(imageFile.name);
      const fileName = `${uuidv4()}${ext}`;
      const uploadPath = path.join(
        process.cwd(),
        "public",
        "uploads",
        fileName
      );
      fs.writeFileSync(uploadPath, buffer);
      imageUrl = `/uploads/${fileName}`;
    }

    const updatedProduct = await ProductModel.findByIdAndUpdate(
      productId,
      { name, price, description, category, image: imageUrl },
      { new: true }
    );

    if (!updatedProduct) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    return NextResponse.json(
      { message: "Product updated successfully", updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    console.log("PUT error", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

// DELETE Product by ID
export async function DELETE(request, context) {
  await DBConnection();
  const productId = context.params.productId;

  const deletedProduct = await ProductModel.findByIdAndDelete(productId);
  if (!deletedProduct) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  return NextResponse.json(
    {
      message: "Product deleted successfully",
      deletedProduct,
    },
    { status: 200 }
  );
}
