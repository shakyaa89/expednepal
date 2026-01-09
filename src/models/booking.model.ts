import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  numOfPeople: {
    type: Number,
    required: true,
  },
  startDate: {
    type: String,
    required: true,
  },
  experienceLevel: {
    type: String,
    enum: ["Beginner", "Intermediate", "Advanced"],
    required: true,
  },
  specialRequests: {
    type: String,
    required: false,
  },
  emergencyContactName: {
    type: String,
    required: true,
  },
  emergencyContactNumber: {
    type: String,
    required: true,
  },
  dietaryRestrictions: {
    type: String,
    required: false,
  },
  medicalConditions: {
    type: String,
    required: false,
  },
  expedition: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Expedition",
    required: true,
  },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: {
    type: String,
    enum: ["pending", "approved", "declined", "canceled"],
    default: "pending",
  },
});

export default mongoose.models.Booking ||
  mongoose.model("Booking", bookingSchema);
