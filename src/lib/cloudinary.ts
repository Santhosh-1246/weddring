import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

export async function uploadToCloudinary(
  fileBase64OrBuffer: string | Buffer,
  folder = "photography/albums"
): Promise<string> {
  // Check if Cloudinary environment variables are set
  const isCloudinaryConfigured =
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name" &&
    process.env.CLOUDINARY_CLOUD_NAME !== "demo_cloud" &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET;

  if (!isCloudinaryConfigured) {
    console.warn(
      "Cloudinary credentials missing or placeholders used. Returning image data string/fallback."
    );
    if (typeof fileBase64OrBuffer === "string" && fileBase64OrBuffer.startsWith("data:")) {
      return fileBase64OrBuffer;
    }
    if (Buffer.isBuffer(fileBase64OrBuffer)) {
      return `data:image/jpeg;base64,${fileBase64OrBuffer.toString("base64")}`;
    }
    return typeof fileBase64OrBuffer === "string" ? fileBase64OrBuffer : "/images/hero3.jpg";
  }

  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: "image",
      },
      (error, result) => {
        if (error || !result) {
          console.error("Cloudinary Upload Error:", error);
          reject(error || new Error("Cloudinary upload failed"));
        } else {
          resolve(result.secure_url);
        }
      }
    );

    if (typeof fileBase64OrBuffer === "string") {
      if (fileBase64OrBuffer.startsWith("data:")) {
        const base64Data = fileBase64OrBuffer.split(",")[1];
        const buffer = Buffer.from(base64Data, "base64");
        uploadStream.end(buffer);
      } else {
        // If it's a URL or raw base64 string
        cloudinary.uploader.upload(fileBase64OrBuffer, { folder }, (error, result) => {
          if (error || !result) reject(error);
          else resolve(result.secure_url);
        });
      }
    } else {
      uploadStream.end(fileBase64OrBuffer);
    }
  });
}

export async function deleteFromCloudinary(imageUrlOrPublicId: string): Promise<boolean> {
  try {
    const isCloudinaryConfigured =
      process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_CLOUD_NAME !== "your_cloud_name" &&
      process.env.CLOUDINARY_CLOUD_NAME !== "demo_cloud";

    if (!isCloudinaryConfigured) return true;

    // Extract public ID from URL if full URL was provided
    let publicId = imageUrlOrPublicId;
    if (imageUrlOrPublicId.includes("cloudinary.com")) {
      const parts = imageUrlOrPublicId.split("/");
      const uploadIndex = parts.indexOf("upload");
      if (uploadIndex !== -1) {
        // Skip version if present (v1234567)
        const pathAfterUpload = parts.slice(uploadIndex + 1);
        if (pathAfterUpload[0]?.startsWith("v")) {
          pathAfterUpload.shift();
        }
        const fullFileName = pathAfterUpload.join("/");
        publicId = fullFileName.replace(/\.[^/.]+$/, "");
      }
    }

    const res = await cloudinary.uploader.destroy(publicId);
    return res.result === "ok";
  } catch (error) {
    console.error("Cloudinary delete error:", error);
    return false;
  }
}

export default cloudinary;
