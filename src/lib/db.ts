import mongoose from "mongoose";

let isConnected = false;

export default async function connectDB() {
  if (isConnected) return;

  const uri = process.env.MONGO_URI;

  if (!uri) {
    console.log("No URI");
    return;
  }

  const conn = await mongoose.connect(uri);
  isConnected = conn.connections[0].readyState === 1;
  console.log("Connected to DB");
}
