"use client";

import { useForm, useFieldArray } from "react-hook-form";
import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Expedition } from "@/interfaces/expedition";

type FormValues = Omit<
  Expedition,
  "highlights" | "included" | "notIncluded" | "images"
> & {
  highlights: { value: string }[];
  included: { value: string }[];
  notIncluded: { value: string }[];
  images: File[];
};

export default function UpdateExpeditionPage() {
  const { id } = useParams();
  const router = useRouter();

  const { register, control, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: {
      highlights: [{ value: "" }],
      included: [{ value: "" }],
      notIncluded: [{ value: "" }],
      itinerary: [{ day: 1, title: "", description: "" }],
    },
  });

  const [existingImages, setExistingImages] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const highlightsArray = useFieldArray({ control, name: "highlights" });
  const includedArray = useFieldArray({ control, name: "included" });
  const notIncludedArray = useFieldArray({ control, name: "notIncluded" });
  const itineraryArray = useFieldArray({ control, name: "itinerary" });

  /* Fetch */
  useEffect(() => {
    if (!id) return;

    const fetchExpedition = async () => {
      try {
        const res = await axios.get(`/api/expeditions/${id}`);
        const data: Expedition = res.data.data;

        reset({
          ...data,
          highlights: data.highlights.map((h) => ({ value: h })),
          included: data.included.map((i) => ({ value: i })),
          notIncluded: data.notIncluded.map((n) => ({ value: n })),
          images: [],
        });

        setExistingImages(data.images || []);
      } catch {
        toast.error("Failed to load expedition");
      }
    };

    fetchExpedition();
  }, [id, reset]);

  /* Images */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    setSelectedFiles(files);

    imagePreviews.forEach(URL.revokeObjectURL);
    setImagePreviews(files.map((f) => URL.createObjectURL(f)));
  };

  const uploadToCloudinary = async (files: File[]) => {
    const urls: string[] = [];
    for (const file of files) {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("upload_preset", "unsigned_preset");

      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/dgwioe69z/image/upload",
        fd
      );
      urls.push(res.data.secure_url);
    }
    return urls;
  };

  const removeExistingImage = (url: string) => {
    setExistingImages((prev) => prev.filter((img) => img !== url));
  };

  /* Submit */
  const onSubmit = async (data: FormValues) => {
    try {
      setUploading(true);

      const uploadedImages = selectedFiles.length
        ? await uploadToCloudinary(selectedFiles)
        : [];

      const payload: Expedition = {
        ...data,
        highlights: data.highlights.map((h) => h.value),
        included: data.included.map((i) => i.value),
        notIncluded: data.notIncluded.map((n) => n.value),
        images: [...existingImages, ...uploadedImages],
      };

      await axios.put(`/api/expeditions/${id}`, payload);

      toast.success("Expedition updated");
      router.push("/dashboard");
    } catch {
      toast.error("Update failed");
    } finally {
      setUploading(false);
    }
  };

  /* UI */
  return (
    <div className="md:p-6 max-w-6xl md:mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-semibold">Update Expedition</h1>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-4 bg-white p-6 rounded shadow-sm"
      >
        <div>
          <label>Title</label>
          <input
            {...register("title")}
            className="w-full border p-3 rounded border-black/20"
            placeholder="Everest Base Camp"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div>
            <label>Location</label>
            <input
              {...register("location")}
              className="w-full border p-3 rounded border-black/20"
              placeholder="Nepal"
            />
          </div>
          <div>
            <label>Duration</label>
            <input
              {...register("duration")}
              className="w-full border p-3 rounded border-black/20"
              placeholder="10 Days"
            />
          </div>
          <div>
            <label>Price</label>
            <input
              {...register("price")}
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
              {...register("groupSize")}
              className="w-full border p-3 rounded border-black/20"
              placeholder="Max participants"
            />
          </div>
        </div>

        <div>
          <label>Max Elevation</label>
          <input
            {...register("elevation")}
            className="w-full border p-3 rounded border-black/20"
            placeholder="e.g., 5364"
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
          <div className="flex gap-2 mt-2 flex-wrap">
            {existingImages.map((img) => (
              <div key={img} className="relative">
                <img
                  src={img}
                  className="h-20 w-20 object-cover rounded border-black/20"
                />
                <button
                  type="button"
                  onClick={() => removeExistingImage(img)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2"
                >
                  ×
                </button>
              </div>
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
          {uploading ? "Updating..." : "Update Expedition"}
        </button>
      </form>
    </div>
  );
}
