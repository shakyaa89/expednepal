"use client";

import { Expedition } from "@/interfaces/expedition";
import axios from "axios";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Page() {
  const [open, setOpen] = useState(false);

  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [budgetFilter, setBudgetFilter] = useState("all");
  const [expeditions, setExpeditions] = useState<Expedition[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchExpeditions = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/expeditions");
      setExpeditions(response.data.data);
    } catch (error) {
      console.error("Error fetching expeditions:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredExpeditions = expeditions.filter((exp) => {
    const difficultyCheck =
      difficultyFilter === "all" ||
      difficultyFilter === exp.difficulty.toLowerCase();
    const budgetCheck =
      budgetFilter === "all" || budgetFilter === exp.budget.toLowerCase();
    return budgetCheck && difficultyCheck;
  });

  const handleReset = () => {
    setDifficultyFilter("all");
    setBudgetFilter("all");
  };

  useEffect(() => {
    fetchExpeditions();
  }, []);

  console.log(expeditions);

  return (
    <div className="flex flex-col max-sm:flex-col">
      <button
        className="hidden max-sm:block w-full p-3 border-b border-[#144736]/40 text-left font-medium"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide Filters" : "Show Filters"}
      </button>

      <div className="flex flex-row max-sm:flex-col">
        <div
          className={`w-64 h-screen p-6 border-r border-[#144736]/40 bg-transparent max-sm:w-full max-sm:h-auto max-sm:border-r-0 max-sm:border-b max-sm:p-4 ${
            open ? "max-sm:block" : "max-sm:hidden"
          }`}
        >
          <h2 className="text-xl font-semibold mb-6 max-sm:mb-4">Filters</h2>

          <div className="mb-6 group max-sm:block">
            <label className="block mb-2 text-sm">Difficulty</label>
            <div className="border border-[#144736]/40 p-2 rounded cursor-pointer">
              Select difficulty
            </div>

            <div className="mt-2 ml-2 space-y-1 max-sm:block max-sm:ml-0">
              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="difficulty"
                  value="all"
                  checked={difficultyFilter === "all"}
                  onChange={() => setDifficultyFilter("all")}
                />
                All
              </label>

              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="difficulty"
                  value="beginner"
                  checked={difficultyFilter === "beginner"}
                  onChange={() => setDifficultyFilter("beginner")}
                />
                Beginner
              </label>

              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="difficulty"
                  value="intermediate"
                  checked={difficultyFilter === "intermediate"}
                  onChange={() => setDifficultyFilter("intermediate")}
                />
                Intermediate
              </label>

              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="difficulty"
                  value="advanced"
                  checked={difficultyFilter === "advanced"}
                  onChange={() => setDifficultyFilter("advanced")}
                />
                Advanced
              </label>
            </div>
          </div>

          <div className="mb-4 group max-sm:block">
            <label className="block mb-2 text-sm">Budget</label>
            <div className="border border-[#144736]/40 p-2 rounded cursor-pointer">
              Select Budget
            </div>

            <div className="mt-2 ml-2 space-y-1 max-sm:block max-sm:ml-0">
              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="budget"
                  value="all"
                  checked={budgetFilter === "all"}
                  onChange={() => setBudgetFilter("all")}
                />
                All
              </label>

              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="budget"
                  value="low"
                  checked={budgetFilter === "low"}
                  onChange={() => setBudgetFilter("low")}
                />
                Low
              </label>
              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="budget"
                  value="medium"
                  checked={budgetFilter === "medium"}
                  onChange={() => setBudgetFilter("medium")}
                />
                Medium
              </label>
              <label className="flex items-center gap-2 text-md">
                <input
                  type="radio"
                  name="budget"
                  value="high"
                  checked={budgetFilter === "high"}
                  onChange={() => setBudgetFilter("high")}
                />
                High
              </label>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-3 pt-10 max-sm:pt-4 max-sm:pb-6">
            <button
              className="w-full p-2 rounded border font-medium border-[#144736] text-[#144736] bg-transparent"
              onClick={handleReset}
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Expeditions Grid */}
        <div className="w-full flex flex-col">
          <h1 className="text-4xl text-bold p-4 flex">Expeditions</h1>

          {loading && (
            <div className="w-full flex justify-center items-center mt-20">
              <Loader2 className="animate-spin" size={50} color="#144736" />
            </div>
          )}

          {!loading && filteredExpeditions.length === 0 && (
            <div className="w-full flex justify-center items-center mt-20">
              <p className="text-2xl ">No expeditions found</p>
            </div>
          )}

          <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredExpeditions.map((expedition) => (
              <Link
                key={expedition._id}
                href={`/expeditions/${expedition._id}`}
              >
                <div
                  key={expedition._id}
                  className="relative group rounded shadow-sm w-full aspect-square overflow-hidden"
                >
                  <img
                    loading="lazy"
                    src={expedition.images[0]}
                    alt={expedition.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute p-4 sm:p-1 md:p-3 lg:p-6 inset-0 bg-black/40 select-none group-hover:bg-black/80 transition-all duration-300 flex flex-col justify-end items-start text-white">
                    <h3 className="font-semibold text-3xl">
                      {expedition.title}
                    </h3>

                    <p className="text-lg mb-1">
                      Duration: {expedition.duration}
                    </p>

                    <p className="text-lg mb-2 capitalize">
                      Budget: {expedition.budget}
                    </p>

                    <span className="px-3 py-1 rounded-full text-sm font-semibold text-white mb-3 bg-[#144736] capitalize">
                      {expedition.location} • {expedition.difficulty}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
