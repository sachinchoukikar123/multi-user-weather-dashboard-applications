"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Weather = {
  _id?: string;
  city: string;
  temp: number;
  condition: string;
  favorite: boolean;
};

export default function Dashboard() {
  const router = useRouter();

  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState<Weather[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // AI STATES
  const [question, setQuestion] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [aiLoading, setAiLoading] = useState(false);

  // AUTH CHECK
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login");
      return;
    }

    fetchCities();
  }, []);

  // FETCH CITIES
  const fetchCities = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/api/cities", {
        headers: {
          Authorization: token || "",
        },
      });

      const data = await res.json();

      if (res.ok) {
        setWeatherData(Array.isArray(data) ? data : []);
      } else {
        setError(data.message || "Failed to load cities");
      }
    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  // ADD CITY
  const addCity = async () => {
    if (!city.trim()) return;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.0.0.1:5000/api/cities", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token || "",
        },
        body: JSON.stringify({ city }),
      });

      if (res.ok) {
        setCity("");
        fetchCities();
      } else {
        setError("Failed to add city");
      }
    } catch (err) {
      setError("Server error");
    }
  };

  // FAVORITE
  const toggleFavorite = async (id?: string) => {
    if (!id) return;

    try {
      const token = localStorage.getItem("token");

      await fetch(`http://127.0.0.1:5000/api/cities/${id}`, {
        method: "PATCH",
        headers: {
          Authorization: token || "",
        },
      });

      fetchCities();
    } catch (err) {
      setError("Failed to update favorite");
    }
  };

  // DELETE CITY
  const deleteCity = async (id?: string) => {
    if (!id) return;

    try {
      const token = localStorage.getItem("token");

      await fetch(`http://127.0.0.1:5000/api/cities/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: token || "",
        },
      });

      fetchCities();
    } catch (err) {
      setError("Failed to delete city");
    }
  };

  // AI FUNCTION
  const askAI = async () => {
    if (!question) return;

    try {
      setAiLoading(true);

      const res = await fetch(
        "http://127.0.0.1:5000/api/ai",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            question,
            weather: weatherData,
          }),
        }
      );

      const data = await res.json();

      setAiResponse(data.answer);

    } catch (err) {

      setAiResponse("AI Error");

    } finally {

      setAiLoading(false);

    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#1e3a8a] p-6 flex flex-col items-center">

      {/* HEADER */}
      <div className="mt-6">
        <h1 className="text-5xl font-extrabold text-white drop-shadow-lg">
          🌤️ Your Dashboard
        </h1>
      </div>

      {/* INPUT SECTION */}
      <div className="mt-10 flex flex-wrap justify-center gap-4 bg-white/10 backdrop-blur-lg p-6 rounded-2xl shadow-xl">

        <input
          className="border border-gray-500 p-4 w-80 text-white bg-black/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
        />

        <button
          onClick={addCity}
          className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
        >
          Add
        </button>

        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-8 py-4 rounded-xl font-bold text-lg transition"
        >
          Logout
        </button>

      </div>

      {/* ERROR */}
      {error && (
        <p className="text-red-400 text-center mt-4">
          {error}
        </p>
      )}

      {/* LOADING */}
      {loading && (
        <p className="text-white text-center mt-4">
          Loading...
        </p>
      )}

      {/* EMPTY */}
      {!loading && weatherData.length === 0 && (
        <p className="text-gray-300 text-center mt-6">
          No cities added yet.
        </p>
      )}

      {/* WEATHER CARDS */}
      <div className="flex flex-wrap justify-center gap-8 mt-12">

        {weatherData.map((w) => (
          <div
            key={w._id}
            className="w-[420px] p-8 rounded-3xl shadow-2xl bg-gradient-to-br from-blue-500 to-indigo-700 text-white text-center hover:scale-105 transition duration-300"
          >

            {/* CITY */}
            <h2 className="text-5xl font-bold capitalize">
              {w.city}
            </h2>

            {/* TEMP */}
            <div className="mt-8 border-t border-white/30 pt-6">

              <p className="text-6xl font-extrabold">
                🌡️ {w.temp}°C
              </p>

            </div>

            {/* CONDITION */}
            <div className="mt-8 border-t border-white/30 pt-6">

              <p className="text-3xl font-semibold">
                ☁️ {w.condition}
              </p>

            </div>

            {/* BUTTONS */}
            <div className="flex justify-center gap-6 mt-10 border-t border-white/30 pt-6">

              <button
                onClick={() => toggleFavorite(w._id)}
                className="bg-white text-red-500 px-6 py-3 rounded-xl font-bold text-lg hover:scale-105 transition"
              >
                {w.favorite ? "❤️ Favorite" : "🤍 Favorite"}
              </button>

              <button
                onClick={() => deleteCity(w._id)}
                className="bg-red-500 hover:bg-red-600 px-6 py-3 rounded-xl text-lg transition"
              >
                🗑️
              </button>

            </div>

          </div>
        ))}

      </div>

      {/* AI SECTION */}
      <div className="mt-16 w-full max-w-3xl bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl">

        <h2 className="text-4xl font-bold text-white text-center">
          🤖 AI Weather Assistant
        </h2>

        <p className="text-gray-300 text-center mt-3">
          Ask weather-related questions
        </p>

        {/* AI INPUT */}
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Should I carry umbrella today?"
          className="w-full mt-6 p-4 rounded-2xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        {/* AI BUTTON */}
        <button
          onClick={askAI}
          className="w-full mt-5 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-2xl font-bold text-xl hover:scale-[1.02] transition"
        >
          {aiLoading ? "Thinking..." : "Ask AI"}
        </button>

        {/* AI RESPONSE */}
        {aiResponse && (

          <div className="mt-6 bg-black/30 p-6 rounded-2xl text-white text-lg leading-8">

            {aiResponse}

          </div>

        )}

      </div>

    </main>
  );
}