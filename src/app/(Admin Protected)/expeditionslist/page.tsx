"use client";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Expedition {
  _id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  price: string;
  budget: "low" | "medium" | "high";
  image: string;
}

export default function Page() {
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);

  async function fetchExpedition() {
    try {
      const response = await axios.get("/api/expeditions");

      console.log(response?.data?.data);
      setExpeditions(response?.data?.data);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteExpedition(id: string) {
    try {
      const response = await axios.delete(`/api/expeditions/${id}`);

      toast.success(response?.data?.message);
      fetchExpedition();
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchExpedition();
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Manage Expeditions</h1>
        <Link
          href="/admin/addexpedition"
          className="px-4 py-2 bg-[#144736] text-white rounded"
        >
          Add Expedition
        </Link>
      </div>

      <div className="bg-white rounded shadow-sm p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-gray-600 border-b">
              <th className="py-2">Title</th>
              <th className="py-2">Duration</th>
              <th className="py-2">Difficulty</th>
              <th className="py-2">Price</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expeditions.map((e) => (
              <tr key={e._id} className="border-b last:border-b-0">
                <td className="py-3">{e.title}</td>
                <td className="py-3">{e.duration}</td>
                <td className="py-3">{e.difficulty}</td>
                <td className="py-3">${e.price}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <Link
                      href={`#`}
                      className="px-3 py-1 border border-[#144736] text-[#144736] rounded text-sm"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteExpedition(e._id)}
                      className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
