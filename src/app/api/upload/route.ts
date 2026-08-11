import { NextResponse } from "next/server";
import { uploadToCloudinary } from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { image, folder } = body;

    if (!image) {
      return NextResponse.json({ success: false, error: "Image data is required" }, { status: 400 });
    }

    const imageUrl = await uploadToCloudinary(image, folder || "photography/uploads");

    return NextResponse.json({
      success: true,
      imageUrl,
    });
  } catch (error: any) {
    console.error("Upload API error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to upload image" },
      { status: 500 }
    );
  }
}
