import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname: {
    type: "String",
    required: true,
  },
  email: {
    type: "String",
    required: true,
    unique: true,
  },
  password: {
    type: "String",
    required: true,
  },
  phoneNum: {
    type: "String",
    required: true,
  },
  role: {
    type: "String",
    default: "user",
    enum: ["user", "admin", "operator"],
  },
});

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User;
