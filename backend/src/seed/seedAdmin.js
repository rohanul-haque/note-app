import bcrypt from "bcrypt";
import mongoose from "mongoose";
import config from "../config/config.js";
import connectDB from "../config/db.js";
import User from "../models/User.js";

const seedAdmin = async () => {
  try {
    const [, , nameArg, emailArg, passwordArg] = process.argv;

    const name = nameArg || config.adminName;
    const email = (emailArg || config.adminEmail).toLowerCase();
    const password = passwordArg || config.adminPassword;

    if (password.length <= 5) {
      console.error("Password must be more than 5 characters");
      process.exit(1);
    }

    await connectDB();

    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log(`Admin already exists with email: ${email}`);
      await mongoose.connection.close();
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const admin = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      interests: ["admin"],
    });

    console.log("Admin created successfully:", {
      _id: admin._id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });

    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error("Error seeding admin:", error.message);
    process.exit(1);
  }
};

seedAdmin();
