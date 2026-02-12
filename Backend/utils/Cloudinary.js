import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUD_API_KEY,
  api_secret: process.env.CLOUD_API_SECRET,
});

export const uploadOnCloudinary = async (localFilePath) => {
  if (!localFilePath) return null;

  try {
    const response = await cloudinary.uploader.upload(localFilePath, {
      resource_type: "auto",
    });
    console.log("File uploaded to Cloudinary:", response.secure_url);

    fs.existsSync(localFilePath) && fs.unlinkSync(localFilePath);

    return { url: response.secure_url };
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    fs.existsSync(localFilePath) && fs.unlinkSync(localFilePath);
    return null;
  }
};
