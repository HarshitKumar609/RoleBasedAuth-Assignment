import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "../model/user.model.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const adminExists = await User.findOne({ role: "admin" });
    if (adminExists) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const admin = await User.create({
      userName: "admin",
      fullName: "System Administrator",
      email: "admin@example.com",
      password: "Admin@123", // will be auto-hashed
      role: "admin",
    });

    console.log("Admin created successfully:", admin.email);
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
