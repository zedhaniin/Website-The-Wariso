import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export function isCloudinaryConfigured() {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET
  );
}

export function createUploadSignature(folder = "the-wariso") {
  const timestamp = Math.round(Date.now() / 1000);
  const paramsToSign = {
    timestamp,
    folder,
  };

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET
  );

  return {
    signature,
    timestamp,
    folder,
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
  };
}

export async function uploadImageToCloudinary(source, folder = "the-wariso") {
  if (!source || !isCloudinaryConfigured()) {
    return source;
  }

  // If already a remote http(s) URL (e.g. already on Cloudinary), return as-is
  if (typeof source === "string" && (source.startsWith("http://") || source.startsWith("https://"))) {
    return source;
  }

  // Only upload data URIs or local file paths when explicitly passed
  if (typeof source === "string" && source.startsWith("data:image/")) {
    const result = await cloudinary.uploader.upload(source, {
      folder,
      resource_type: "image",
    });
    return result.secure_url;
  }

  return source;
}

export default cloudinary;
