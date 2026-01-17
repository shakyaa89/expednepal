"use client";

import { useForm, useFieldArray, Controller } from "react-hook-form";
import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

interface Itinerary {
  day: number;
  title: string;
  description: string;
}

interface FormValues {
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  budget: string;
  price: string;
  groupSize: string;
  maxElevation: string;
  images: File[];
  shortDescription: string;
  description: string;
  highlights: { value: string }[];
  itinerary: Itinerary[];
  included: { value: string }[];
  notIncluded: { value: string }[];
}

export default function AddExpeditionPage() {
  const { register, control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      highlights: [{ value: "" }],
      itinerary: [{ day: 1, title: "", description: "" }],
      included: [{ value: "" }],
      notIncluded: [{ value: "" }],
      difficulty: "Beginner",
      budget: "Low",
    },
  });

  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const router = useRouter();

  const highlightsArray = useFieldArray({
    control,
    name: "highlights",
  });

  const itineraryArray = useFieldArray({
    control,
    name: "itinerary",
  });

  const includedArray = useFieldArray({
    control,
    name: "included",
  });

  const notIncludedArray = useFieldArray({
    control,
    name: "notIncluded",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setImagePreviews(files.map((file) => URL.createObjectURL(file)));
  };

  const uploadToCloudinary = async (files: File[]) => {
    const urls: string[] = [];
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("upload_preset", "unsigned_preset");
      const res = await axios.post(
        `https://api.cloudinary.com/v1_1/dgwioe69z/image/upload`,
        formData
      );
      urls.push(res.data.secure_url);
    }
    return urls;
  };

  const onSubmit = async (data: FormValues) => {
    try {
      setUploading(true);
      let imageUrls: string[] = [];
      if (data.images && data.images.length > 0) {
        imageUrls = await uploadToCloudinary(data.images);
      }

      const finalData = {
        ...data,
        highlights: data.highlights.map((h) => h.value),
        included: data.included.map((i) => i.value),
        notIncluded: data.notIncluded.map((n) => n.value),
        images: imageUrls,
      };

      await axios.post("/api/expeditions/add", finalData);

      toast.success("Expedition added!");
      reset();
      setImagePreviews([]);
      router.push("/expeditionslist");
    } catch (err) {
      console.error(err);
      alert("Error adding expedition");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="md:p-6 max-w-6xl md:mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Add Expedition</h1>
        <Link
          href="/dashboard"
          className="px-4 py-2 bg-[#144736] text-white rounded"
        >
          Dashboard
        </Link>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 bg-white p-6 rounded shadow-sm"
      >
        <div>
          <label>Title</label>
          <input
            {...register("title", { required: true })}
            className="w-full border p-3 rounded border-black/20"
            placeholder="Everest Base Camp"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label>Location</label>
            <input
              {...register("location", { required: true })}
              className="w-full border p-3 rounded border-black/20"
              placeholder="Nepal"
            />
          </div>
          <div>
            <label>Duration</label>
            <input
              {...register("duration", { required: true })}
              className="w-full border p-3 rounded border-black/20"
              placeholder="10 Days"
            />
          </div>
          <div>
            <label>Price</label>
            <input
              type="text"
              {...register("price", { required: true })}
              className="w-full border p-3 rounded border-black/20"
              placeholder="Price in USD"
            />
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label>Difficulty</label>
            <select
              {...register("difficulty")}
              className="w-full border p-3 rounded border-black/20"
            >
              <option>Beginner</option>
              <option>Intermediate</option>
              <option>Advanced</option>
            </select>
          </div>
          <div>
            <label>Budget</label>
            <select
              {...register("budget")}
              className="w-full border p-3 rounded border-black/20"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>
          <div>
            <label>Group Size</label>
            <input
              type="text"
              {...register("groupSize", { required: true })}
              className="w-full border p-3 rounded border-black/20"
              placeholder="Max participants"
            />
          </div>
        </div>

        <div>
          <label>Max Elevation</label>
          <input
            type="text"
            {...register("maxElevation")}
            className="w-full border p-3 rounded border-black/20"
            placeholder="e.g., 5364"
          />
        </div>

        <div>
          <label>Short Description</label>
          <input
            {...register("shortDescription")}
            className="w-full border p-3 rounded border-black/20"
            placeholder="One-line summary"
          />
        </div>

        <div>
          <label>Full Description</label>
          <textarea
            {...register("description")}
            rows={6}
            className="w-full border p-3 rounded border-black/20"
          />
        </div>

        {/* Images */}
        <div>
          <label>Images</label>
          <input
            type="file"
            multiple
            accept="image/*"
            {...register("images")}
            onChange={handleImageChange}
            className="w-full border p-2 rounded border-black/20"
          />
          <div className="flex gap-2 mt-2 flex-wrap">
            {imagePreviews.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`preview-${idx}`}
                className="h-20 w-20 object-cover rounded border-black/20"
              />
            ))}
          </div>
        </div>

        {/* Highlights */}
        <div>
          <label className="pr-5">Highlights</label>
          {highlightsArray.fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`highlights.${index}.value`)}
                className="flex-1 border p-2 rounded border-black/20"
                placeholder="Highlight"
              />
              <button
                type="button"
                onClick={() => highlightsArray.remove(index)}
                className="px-2 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => highlightsArray.append({ value: "" })}
            className="px-3 py-1 bg-[#144736] text-white rounded"
          >
            Add Highlight
          </button>
        </div>

        {/* Itinerary */}
        <div>
          <label className="pr-5">Itinerary</label>
          {itineraryArray.fields.map((field, index) => (
            <div
              key={field.id}
              className="mb-2 border p-2 rounded space-y-1 border-black/20"
            >
              <input
                type="number"
                {...register(`itinerary.${index}.day`)}
                placeholder="Day"
                className="w-full border p-2 rounded border-black/20"
              />
              <input
                {...register(`itinerary.${index}.title`)}
                placeholder="Title"
                className="w-full border p-2 rounded border-black/20"
              />
              <textarea
                {...register(`itinerary.${index}.description`)}
                placeholder="Description"
                rows={2}
                className="w-full border p-2 rounded resize-none min-h-0 border-black/20"
              />
              <button
                type="button"
                onClick={() => itineraryArray.remove(index)}
                className="px-2 bg-red-500 text-white rounded"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              itineraryArray.append({ day: 1, title: "", description: "" })
            }
            className="px-3 py-1 bg-[#144736] text-white rounded"
          >
            Add Day
          </button>
        </div>

        {/* Included */}
        <div>
          <label className="pr-5">Included</label>
          {includedArray.fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`included.${index}.value`)}
                className="flex-1 border p-2 rounded border-black/20"
              />
              <button
                type="button"
                onClick={() => includedArray.remove(index)}
                className="px-2 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => includedArray.append({ value: "" })}
            className="px-3 py-1 bg-[#144736] text-white rounded"
          >
            Add Included
          </button>
        </div>

        {/* Not Included */}
        <div>
          <label className="pr-5">Not Included</label>
          {notIncludedArray.fields.map((field, index) => (
            <div key={field.id} className="flex gap-2 mb-2">
              <input
                {...register(`notIncluded.${index}.value`)}
                className="flex-1 border p-2 rounded border-black/20"
              />
              <button
                type="button"
                onClick={() => notIncludedArray.remove(index)}
                className="px-2 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
          <button
            type="button"
            onClick={() => notIncludedArray.append({ value: "" })}
            className="px-3 py-1 bg-[#144736] text-white rounded"
          >
            Add Not Included
          </button>
        </div>

        <button
          type="submit"
          disabled={uploading}
          className="px-5 py-2 bg-[#144736] text-white rounded font-medium disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none"
        >
          {uploading ? "Uploading..." : "Add Expedition"}
        </button>
      </form>
    </div>
  );
}
