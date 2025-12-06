import mongoose from "mongoose";

const expeditionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  duration: { type: String, required: true },
  difficulty: { type: String, required: true },
  budget: { type: String, required: false },
  price: { type: String, required: true },
  groupSize: { type: String, required: true },
  elevation: { type: String, required: true },
  images: { type: [String], default: [] },
  description: { type: String, required: true },
  highlights: { type: [String], default: [] },
  itinerary: [
    {
      day: { type: Number, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
    },
  ],
  included: { type: [String], default: [] },
  notIncluded: { type: [String], default: [] },
});

export default mongoose.models.Expedition ||
  mongoose.model("Expedition", expeditionSchema);
