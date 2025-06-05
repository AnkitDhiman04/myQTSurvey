"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!email) {
      setError("Please enter your email address.");
      return;
    }

    try {
      const res = await axios.post("https://qtsurvey.rajeshnagar.site/api/u1/auth/forgot-password", {
      // const res = await axios.post("http://localhost:8585/api/u1/auth/forgot-password", {
        email,
      });

      if (res.data?.message) {
        setMessage("Reset link sent to your email.");
        setEmail("");
      }
    } catch (err) {
      console.error("Forgot password error:", err);
      setError(
        err?.response?.data?.message || "Failed to send reset link. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="text-center">
        <h1 className="text-black text-3xl md:text-4xl font-bold mb-8">
          Forgot your password?
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white relative rounded-3xl p-8 shadow-lg max-w-full"
        >
          <h2 className="text-lg font-semibold mb-4 text-left">
            Enter your email to receive a reset link
          </h2>

          <input
            type="email"
            placeholder="Enter your email"
            className="w-full p-3 border border-gray-300 rounded-xl mb-4 focus:outline-none focus:ring-2 focus:ring-red-400"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {error && <p className="text-red-600 text-sm mb-2">{error}</p>}
          {message && <p className="text-green-600 text-sm mb-2">{message}</p>}

          <button
            type="submit"
            className="w-full mt-4 bg-[#293072] cursor-pointer hover:bg-[#293072] text-white font-semibold py-3 rounded-full transition duration-200"
          >
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
}
