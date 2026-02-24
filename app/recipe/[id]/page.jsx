import Link from "next/link";

async function getMeal(id) {
  const res = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;

  const data = await res.json();
  return data.meals?.[0] || null;
}


function getYoutubeId(url) {
  if (!url) return null;
  const regExp = /v=([^&]+)/;
  const match = url.match(regExp);
  return match ? match[1] : null;
}


export default async function Page({ params }) {
  const { id } = await params;

  if (!id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Invalid ID ❌</p>
      </div>
    );
  }

  const meal = await getMeal(id);

  if (!meal) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Meal not found ❌</p>
      </div>
    );
  }

  const youtubeId = getYoutubeId(meal.strYoutube);

  return (
    <div className="bg-gray-100 min-h-screen px-4 py-10">
      <div className="bg-white max-w-5xl mx-auto rounded-3xl shadow-lg overflow-hidden">

        <div className="grid md:grid-cols-2">

          
          <div className="relative group">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="h-72 md:h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-black/70 text-white text-xs px-3 py-1 rounded-full">
                {meal.strCategory}
              </span>
              <span className="bg-white/80 text-gray-800 text-xs px-3 py-1 rounded-full">
                {meal.strArea}
              </span>
            </div>
          </div>

        
          <div className="p-6 flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-semibold mb-3">
                {meal.strMeal}
              </h1>

              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                {meal.strInstructions}
              </p>

              
              {youtubeId && (
                <div className="aspect-video w-full rounded-xl overflow-hidden shadow-md">
                  <iframe
                    src={`https://www.youtube.com/embed/${youtubeId}`}
                    title="Recipe Video"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              )}
            </div>

            <div className="mt-6 flex justify-between items-center">
              <Link
                href="/"
                className="text-sm text-gray-500 hover:text-black transition"
              >
                ← Back
              </Link>

              <span className="text-xs text-gray-400">
                RecipeHub
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
