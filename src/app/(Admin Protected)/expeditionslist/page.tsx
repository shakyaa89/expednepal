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

  const [deleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [expeditionIdDelete, setExpeditionIdDelete] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  async function fetchExpedition() {
    try {
      const response = await axios.get("/api/expeditions");
      setExpeditions(response?.data?.data);
      setCurrentPage(1);
    } catch (error) {
      console.log(error);
    }
  }

  async function deleteExpedition(id: string) {
    setDeleting(true);
    try {
      const response = await axios.delete(`/api/expeditions/${id}`);
      toast.success(response?.data?.message);
      setShowDeleteModal(false);
      fetchExpedition();
    } catch (error) {
      console.log(error);
    } finally {
      setDeleting(false);
    }
  }

  useEffect(() => {
    fetchExpedition();
  }, []);

  const totalPages = Math.max(1, Math.ceil(expeditions.length / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * pageSize;
  const paginatedExpeditions = expeditions.slice(
    startIndex,
    startIndex + pageSize,
  );

  return (
    <div>
      {deleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowDeleteModal(false)}
          />

          <div className="relative bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6">
            <h2 className="text-2xl font-bold text-[#144736] mb-2">
              Are you sure you want to delete this expedition?
            </h2>
            <p className="text-gray-700 mb-4">
              Confirm your deletion of this expedition.
            </p>

            <div className="flex justify-end gap-2">
              <button
                disabled={deleting}
                onClick={() => {
                  deleteExpedition(expeditionIdDelete);
                  setExpeditionIdDelete("");
                }}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:brightness-105 disabled:opacity-80"
              >
                {deleting ? "Deleting..." : "Delete"}
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="px-4 py-2 bg-[#144736] text-white rounded-md hover:brightness-105"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-xl sm:text-2xl font-semibold">
            Manage Expeditions
          </h1>
          <p className="text-xs sm:text-sm text-gray-500">
            Showing {paginatedExpeditions.length} of {expeditions.length}
          </p>
        </div>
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
            {paginatedExpeditions.map((e) => (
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
                      href={`/updateexpedition/${e._id}`}
                      className="px-3 py-1 border border-[#144736] text-[#144736] rounded text-xs sm:text-sm text-center"
                    >
                      Edit
                    </Link>
                    <button
                      onClick={() => {
                        setExpeditionIdDelete(e._id);
                        setShowDeleteModal(true);
                      }}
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

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
        <p className="text-xs sm:text-sm text-gray-500">
          Page {safeCurrentPage} of {totalPages}
        </p>
        <div className="flex gap-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={safeCurrentPage === 1}
            className="px-3 py-1 border border-gray-300 rounded text-xs sm:text-sm disabled:opacity-50"
          >
            Previous
          </button>
          <button
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={safeCurrentPage === totalPages}
            className="px-3 py-1 border border-gray-300 rounded text-xs sm:text-sm disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
