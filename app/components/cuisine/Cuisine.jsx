"use client";

import React, { useContext } from "react";
import { MyContext } from "@/app/context/Context";

const Cuisine = () => {
  const { fetchData, selectedCuisine } = useContext(MyContext);

  const featuredAreas = [
    "American",
    "British",
    "Canadian",
    "Chinese",
    "Indian",
    "Italian",
    "Mexican",
    "Russian",
    "Thai",
  ];

  const handleCuisineClick = (area) => {
    fetchData(`filter.php?a=${area}`, area);
  };

  return (
    <section className="bg-white border-b pt-16">
      <div className="max-w-7xl mx-auto px-4 py-6">

       
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-gray-800">
            Filter by Cuisine
          </h2>

          {selectedCuisine && (
            <button
              onClick={() => fetchData("search.php?f=a", null)}
              className="text-sm text-gray-500 hover:text-black transition"
            >
              Clear
            </button>
          )}
        </div>

        
        <div className="flex flex-wrap gap-3">
          {featuredAreas.map((area) => (
            <button
              key={area}
              onClick={() => handleCuisineClick(area)}
              className={`px-4 py-1.5 text-sm rounded-full border transition-all duration-300
                ${
                  selectedCuisine === area
                    ? "bg-black text-white border-black"
                    : "border-gray-300 text-gray-600 hover:bg-black hover:text-white"
                }`}
            >
              {area}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Cuisine;
