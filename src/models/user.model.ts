import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  phoneNum: {
    type: String,
    required: true,
  },
  userLocation: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    default: "user",
    enum: ["user", "admin", "operator"],
  },
  hasOnboarded: {
    type: Boolean,
    default: false,
  },
  preferences: {
    experienceLevel: { type: String, default: "" },
    preferredDurationDays: { type: Number, default: 0 },
    budget: { type: String, default: "" },
    location: { type: String, default: "" },
    fitnessLevel: { type: String, default: "" },
  },
});

export default mongoose.models.User || mongoose.model("User", userSchema);
