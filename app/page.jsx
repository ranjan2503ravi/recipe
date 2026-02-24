"use client";

import React, { useContext } from "react";
import { MyContext } from "./context/Context";
import Loading from "./Loading/Loading";
import Link from "next/link";

const Page = () => {
  const { Data, selectedCuisine, loading, searchTerm } =
    useContext(MyContext);

  return (
    <section className="bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Dynamic Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">

            {searchTerm
              ? `Search Results for "${searchTerm}"`
              : selectedCuisine
                ? `${selectedCuisine} Recipes`
                : "Recipes Collection"}

          </h1>

          <p className="text-gray-500 text-sm mt-2">
            {searchTerm
              ? `Showing results related to "${searchTerm}"`
              : selectedCuisine
                ? `Showing meals from ${selectedCuisine}`
                : "Discover delicious meals from around the world"}
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <Loading />
        ) : Data && Data.length === 0 ? (
          <div className="flex justify-center py-16">
            <p className="text-gray-500 text-sm">
              No recipes found.
            </p>
          </div>
        ) : (
          /* Recipes Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {Data &&
              Data.map((meal) => (
                <div
                  key={meal.idMeal}
                  className="group bg-white rounded-xl shadow-sm hover:shadow-md 
                             transition-all duration-300 overflow-hidden cursor-pointer"
                >
                  {/* Image */}
                  <div className="overflow-hidden">
                    <img
                      src={meal.strMealThumb}
                      alt={meal.strMeal}
                      className="w-full h-36 object-cover 
                                 group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Title */}
                  <div className="p-3 text-center">
                    <h2 className="text-sm font-medium text-gray-800 truncate">
                      {meal.strMeal}
                    </h2>
                    <Link href={`/recipe/${meal.idMeal}`}>
                      <p className="text-xs text-blue-500 mt-1">View Recipe</p>
                    </Link>

                  </div>
                </div>
              ))}
          </div>
        )}

      </div>
    </section>
  );
};

export default Page;
