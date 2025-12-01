"use client";

import Link from "next/link";
import { useState } from "react";

const expeditions = [
  {
    id: 1,
    title: "Everest Base Camp",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Advanced",
    budget: "high",
    image:
      "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
  },
  {
    id: 2,
    title: "Annapurna Circuit",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Intermediate",
    budget: "medium",
    image:
      "https://www.intrepidtravel.com/adventures/wp-content/uploads/2018/05/Hiker-800.jpg",
  },
  {
    id: 3,
    title: "Langtang Valley",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Beginner",
    budget: "low",
    image:
      "https://nepalhikingadventure.com/wp-content/uploads/2019/07/Langtang_Lerung.jpg",
  },
  {
    id: 4,
    title: "Mardi Himal",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Intermediate",
    budget: "medium",
    image:
      "https://images.squarespace-cdn.com/content/v1/583243e64402433d874f1b16/2c6fc5f4-0b62-4a27-9967-517ca22c7132/shutterstock_1235207290.jpg",
  },
  {
    id: 5,
    title: "Gosaikunda Trek",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Beginner",
    budget: "low",
    image:
      "https://mosaicadventure.com/wp-content/uploads/2019/07/gosaikunda-trek-1024x592.jpg",
  },
  {
    id: 6,
    title: "Kanchenjunga Base Camp",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Advanced",
    budget: "high",
    image:
      "https://media.greenvalleynepaltreks.com/uploads/fullbanner/kanchenjunga-base-camp-trek.webp",
  },
  {
    id: 7,
    title: "Manaslu Circuit Trek",
    location: "Nepal",
    duration: "12 Days",
    difficulty: "Advanced",
    budget: "high",
    image:
      "https://www.adventurepeaks.com/site/assets/files/1430/manaslu_circuit_trek.jpg",
  },

  {
    id: 8,
    title: "Upper Mustang Trek",
    location: "Nepal",
    duration: "14 Days",
    difficulty: "Intermediate",
    budget: "high",
    image:
      "https://www.nepalmountaintrekkers.com/wp-content/uploads/2021/03/upper-mustang-trek.jpg",
  },

  {
    id: 9,
    title: "Poon Hill Trek",
    location: "Nepal",
    duration: "5 Days",
    difficulty: "Beginner",
    budget: "low",
    image:
      "https://cdn.kimkim.com/files/a/content_articles/featured_photos/74dfce21abff80f14fd501956759a22cb0a4f87d/big-e0fba472b017e4dfc1cfda6e00d22ba8.jpg",
  },

  {
    id: 10,
    title: "Tilicho Lake Trek",
    location: "Nepal",
    duration: "10 Days",
    difficulty: "Intermediate",
    budget: "medium",
    image:
      "https://www.nepaltrekhub.com/wp-content/uploads/2020/12/tilicho-lake-trek.jpg",
  },

  {
    id: 11,
    title: "Rara Lake Trek",
    location: "Nepal",
    duration: "8 Days",
    difficulty: "Beginner",
    budget: "medium",
    image:
      "https://media.app.nepalguidetrekking.com/uploads/media/BlogImages/Rara-Lake-View.jpg",
  },

  {
    id: 12,
    title: "Makalu Base Camp Trek",
    location: "Nepal",
    duration: "16 Days",
    difficulty: "Advanced",
    budget: "high",
    image:
      "https://cdn.kimkim.com/files/a/content_articles/featured_photos/499bbc80ffd91eb0216d4a48c9bca9610aef20c9/big-9ea4c0d19a2f8566fe3b190af06bb823.jpg",
  },
];

export default function Page() {
  const [open, setOpen] = useState(false);

  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [budgetFilter, setBudgetFilter] = useState("all");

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

  return (
    <div className="flex flex-col max-sm:flex-col">
      <button
        className="hidden max-sm:block w-full p-3 border-b border-[#144736]/40 text-left font-medium"
        onClick={() => setOpen(!open)}
      >
        {open ? "Hide Filters" : "Show Filters"}
      </button>

      <div className="flex flex-row max-sm:flex-col">
        {/* Filters */}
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

          <div className="flex-1 p-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredExpeditions.map((expedition) => (
              <Link href={`/expeditionsdetails`}>
                <div
                  key={expedition.id}
                  className="relative group rounded shadow-sm w-full aspect-square overflow-hidden"
                >
                  <img
                    loading="lazy"
                    src={expedition.image}
                    alt={expedition.title}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div className="absolute p-4 sm:p-1 md:p-3 lg:p-6 inset-0 bg-black/40 select-none group-hover:bg-black/80 transition-all duration-300 flex flex-col justify-end items-start text-white">
                    <h3 className="font-semibold text-3xl text-center">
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
