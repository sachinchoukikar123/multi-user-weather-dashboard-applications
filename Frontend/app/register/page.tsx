"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // REGISTER FUNCTION
  const handleRegister = async () => {
    setError("");

    if (!name || !email || !password || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://127.0.0.1:5000/api/auth/register",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.message || "Registration failed");
      }

    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#312e81] px-4">

      {/* REGISTER CARD */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-[28px] shadow-2xl p-5">

        {/* ICON */}
        <div className="flex justify-center">

          <div className="w-16 h-16 rounded-full bg-blue-500/20 border-4 border-blue-500 flex items-center justify-center text-3xl">
            🌤️
          </div>

        </div>

        {/* TITLE */}
        <div className="text-center mt-3">

          <h1 className="text-3xl font-extrabold text-white">
            Create Account
          </h1>

          <p className="text-gray-300 mt-1 text-sm">
            Register to your Weather Dashboard
          </p>

          <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mt-3"></div>

        </div>

        {/* ERROR */}
        {error && (
          <p className="text-red-400 text-center mt-3 text-sm">
            {error}
          </p>
        )}

        {/* FULL NAME */}
        <div className="mt-3">

          <label className="text-white font-semibold text-sm">
            Full Name
          </label>

          <input
            type="text"
            placeholder="Enter full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full p-2.5 rounded-xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* EMAIL */}
        <div className="mt-3">

          <label className="text-white font-semibold text-sm">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1 w-full p-2.5 rounded-xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* PASSWORD */}
        <div className="mt-3">

          <label className="text-white font-semibold text-sm">
            Password
          </label>

          <input
            type="password"
            placeholder="Create password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1 w-full p-2.5 rounded-xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mt-3">

          <label className="text-white font-semibold text-sm">
            Confirm Password
          </label>

          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="mt-1 w-full p-2.5 rounded-xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* REGISTER BUTTON */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full mt-5 bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-[1.01] transition duration-300 text-white py-2.5 rounded-xl font-bold text-lg shadow-xl"
        >
          {loading ? "Registering..." : "Register →"}
        </button>

        {/* LOGIN LINK */}
        <p className="text-center text-gray-300 mt-4 text-sm">

          Already have an account?{" "}

          <span
            onClick={() => router.push("/login")}
            className="text-blue-400 cursor-pointer hover:underline font-semibold"
          >
            Login
          </span>

        </p>

      </div>

    </main>
  );
}