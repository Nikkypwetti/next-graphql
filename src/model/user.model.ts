import mongoose from "mongoose";

// Define the user schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  // Automatically adds createdAt and updatedAt
  { timestamps: true } 
);

// Use existing model if already compiled (important for  hot reload)
const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

export default UserModel;
