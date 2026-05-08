"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // LOGIN FUNCTION
  const handleLogin = async () => {
    setError("");

    // VALIDATION
    if (!email || !password) {
      setError("Please fill all fields");
      return;
    }

    if (!email.includes("@")) {
      setError("Enter valid email");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://127.0.0.1:5000/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (res.ok && data.token) {

        localStorage.setItem(
          "token",
          `Bearer ${data.token}`
        );

        router.push("/dashboard");

      } else {
        setError(data.message || "Invalid credentials");
      }

    } catch (err) {
      setError("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#020617] via-[#0f172a] to-[#312e81] px-4">

      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-[30px] shadow-2xl p-6">

        {/* WEATHER ICON */}
        <div className="flex justify-center">

          <div className="w-20 h-20 rounded-full bg-blue-500/20 border-4 border-blue-500 flex items-center justify-center text-4xl shadow-lg">
            🌤️
          </div>

        </div>

        {/* TITLE */}
        <div className="text-center mt-4">

          <h1 className="text-4xl font-extrabold text-white">
            Welcome Back
          </h1>

          <p className="text-gray-300 mt-2">
            Login to your Weather Dashboard
          </p>

          <div className="w-28 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mt-4"></div>

        </div>

        {/* ERROR */}
        {error && (
          <p className="text-red-400 text-center mt-4 text-sm">
            {error}
          </p>
        )}

        {/* EMAIL */}
        <div className="mt-5">

          <label className="text-white font-semibold text-sm">
            Email
          </label>

          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleLogin()
            }
            className="mt-2 w-full p-3 rounded-2xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* PASSWORD */}
        <div className="mt-4">

          <label className="text-white font-semibold text-sm">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && handleLogin()
            }
            className="mt-2 w-full p-3 rounded-2xl bg-black/30 border border-blue-500/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

        </div>

        {/* REMEMBER + FORGOT */}
        <div className="flex justify-between items-center mt-4 text-sm">

          <label className="flex items-center gap-2 text-gray-300">

            <input type="checkbox" />

            Remember me

          </label>

          <button className="text-blue-400 hover:underline">
            Forgot password?
          </button>

        </div>

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          disabled={loading}
          className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:scale-[1.02] transition duration-300 text-white py-3 rounded-2xl font-bold text-xl shadow-xl"
        >
          {loading ? "Logging in..." : "Login →"}
        </button>

        {/* REGISTER LINK */}
        <p className="text-center text-gray-300 mt-5 text-sm">

          Don’t have an account?{" "}

          <span
            onClick={() => router.push("/register")}
            className="text-blue-400 cursor-pointer hover:underline font-semibold"
          >
            Register
          </span>

        </p>

      </div>

    </main>
  );
}