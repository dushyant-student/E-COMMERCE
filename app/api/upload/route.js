
import { NextResponse } from "next/server";
import cloudinary from "@/app/lib/cloudinary";

export const runtime = "nodejs";

export async function POST(request) {
  try {
    const formData = await request.formData();

    const folder = formData.get("folder") || "products";

    const allowedFolders = [
      "categories",
      "products",
      "brands",
      "collections",
      "users",
      "admins"
    ];

    if (!allowedFolders.includes(folder)) {
      return NextResponse.json(
        { success: false, message: "Invalid folder" },
        { status: 400 }
      );
    }

    // Receive single OR multiple images
    const singleImage = formData.get("image");
    const multipleImages = formData.getAll("images");

    const files = [
      ...(singleImage ? [singleImage] : []),
      ...multipleImages,
    ];

    if (files.length === 0) {
      return NextResponse.json(
        { success: false, message: "Image is required" },
        { status: 400 }
      );
    }

    // Validate all images
    for (const file of files) {
      if ( !file || typeof file.arrayBuffer !== "function" ) {
        return NextResponse.json(
          { success: false, message: "Invalid image file" },
          { status: 400 }
        );
      }

      
      if (!file.type.startsWith("image/")) {
        return NextResponse.json(
          { success: false, message: "Only images allowed" },
          { status: 400 }
        );
      }

      if (file.size > 5 * 1024 * 1024) {
        return NextResponse.json(
          { success: false, message: "Maximum image size is 5MB" },
          { status: 400 }
        );
      }
    }

    // Upload all images to Cloudinary
    const uploadedFiles = await Promise.all(
      files.map(async (file) => {
        const buffer = Buffer.from(
          await file.arrayBuffer()
        );

        const result = await new Promise(
          (resolve, reject) => {
            cloudinary.uploader
              .upload_stream(
                {
                  folder: `E-commerce/${folder}`,
                  resource_type: "image",
                },
                (error, result) => {
                  if (error) reject(error);
                  else resolve(result);
                }
              )
              .end(buffer);
          }
        );

        return {
          url: result.secure_url,
          publicId: result.public_id,
        };
      })
    );

    return NextResponse.json({
      success: true,
      files: uploadedFiles,
    });

  } catch (error) {
    console.error("Cloudinary upload:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message || "Image upload failed",
      },
      { status: 500 }
    );
  }
}
