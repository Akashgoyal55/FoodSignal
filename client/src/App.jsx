import { useState } from "react";
import "./index.css";

function App() {
  const [dish, setDish] = useState("");
  const [city, setCity] = useState("San Francisco");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();

    if (!dish || !city) {
      alert("Please enter both dish and city");
      return;
    }

    setLoading(true);
    setResults([]);

    try {
      const response = await fetch("http://localhost:5000/api/search", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ dish, city })
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.error || "Something went wrong");
        return;
      }

      setResults(data.results);
    } catch (error) {
      console.error(error);
      alert("Could not connect to backend");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-bold text-gray-900">
            DishFinder
          </h1>
          <p className="mt-3 text-gray-600">
            Find the best restaurant for the exact food you are craving.
          </p>
        </div>

        <form
          onSubmit={handleSearch}
          className="rounded-2xl bg-white p-6 shadow-md"
        >
          <div className="grid gap-4 md:grid-cols-3">
            <div className="md:col-span-2">
              <label className="mb-2 block font-medium text-gray-700">
                What are you craving?
              </label>
              <input
                type="text"
                value={dish}
                onChange={(e) => setDish(e.target.value)}
                placeholder="red sauce pasta"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium text-gray-700">
                City
              </label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="San Francisco"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-black"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 w-full rounded-xl bg-black px-4 py-3 font-semibold text-white hover:bg-gray-800"
          >
            {loading ? "Searching..." : "Find Best Places"}
          </button>
        </form>

        <section className="mt-10 space-y-5">
          {results.map((restaurant) => (
            <div
              key={restaurant.id}
              className="rounded-2xl bg-white p-6 shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {restaurant.restaurantName}
                  </h2>
                  <p className="mt-1 text-gray-600">
                    {restaurant.address}
                  </p>
                </div>

                <div className="rounded-xl bg-gray-100 px-4 py-2 text-center">
                  <p className="text-sm text-gray-500">Score</p>
                  <p className="text-xl font-bold">
                    {restaurant.finalScore}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-gray-100 px-3 py-1">
                  ⭐ {restaurant.rating}
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1">
                  {restaurant.reviewCount} reviews
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1">
                  Dish match: {restaurant.dishMatchScore}
                </span>
                <span className="rounded-full bg-gray-100 px-3 py-1">
                  Sentiment: {restaurant.sentimentScore}
                </span>
              </div>

              <p className="mt-4 text-gray-700">
                {restaurant.aiReason}
              </p>

              <a
                href={restaurant.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-5 inline-block rounded-xl bg-black px-4 py-2 text-white hover:bg-gray-800"
              >
                Open in Google Maps
              </a>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}

export default App;