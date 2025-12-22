"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface Expedition {
  _id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  price: string;
  image: string;
}

export default function Page() {
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);

  async function fetchExpedition() {
    try {
      const response = await axios.get("/api/expeditions");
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">
          Manage Expeditions
        </h1>
        <Link
          href="/admin/addexpedition"
          className="px-4 py-2 bg-[#144736] text-white rounded text-sm sm:text-base w-fit"
        >
          Add Expedition
        </Link>
      </div>

      <div className="bg-white rounded shadow-sm p-2 sm:p-4 overflow-x-auto">
        <table className="w-full min-w-[600px] text-center">
          <thead>
            <tr className="text-xs sm:text-sm text-gray-600 border-b">
              <th className="py-2">Title</th>
              <th className="py-2 hidden sm:table-cell">Duration</th>
              <th className="py-2 hidden md:table-cell">Difficulty</th>
              <th className="py-2">Price</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expeditions.map((e) => (
              <tr
                key={e._id}
                className="border-b border-black/20 last:border-b-0 text-sm"
              >
                <td className="py-3">{e.title}</td>
                <td className="py-3 hidden sm:table-cell">{e.duration}</td>
                <td className="py-3 hidden md:table-cell">{e.difficulty}</td>
                <td className="py-3">${e.price}</td>
                <td className="py-3">
                  <div className="flex justify-center flex-col sm:flex-row gap-2">
                    <Link
                      href="#"
                      className="px-3 py-1 border border-[#144736] text-[#144736] rounded text-xs sm:text-sm text-center"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => deleteExpedition(e._id)}
                      className="px-3 py-1 bg-red-100 text-red-800 rounded text-xs sm:text-sm"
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
