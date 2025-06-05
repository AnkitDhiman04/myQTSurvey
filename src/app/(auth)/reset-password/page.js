"use client";

import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";

export default function ResetPasswordPage() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!newPassword || !confirmPassword) {
      setError("Please fill in both fields.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      const res = await axios.post(
        "https://qtsurvey.rajeshnagar.site/api/u1/auth/reset-password",
        {
        // const res = await axios.post("http://localhost:8585/api/u1/auth/reset-password", {
          newPassword: newPassword,
          token: token,
        }
      );

      if (res.data?.message === "Password reset successful.") {
        setSuccess("Password has been reset successfully.");
        setTimeout(() => router.push("/login"), 1500);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="text-center">
        <h1 className="text-black text-3xl md:text-4xl font-bold mb-8">
          Reset Your Password
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white relative rounded-3xl p-8 shadow-lg max-w-full"
        >
          <div className="flex flex-col gap-4">
            <input
              type="password"
              placeholder="New Password"
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          {error && <p className="text-red-600 text-sm mt-2">{error}</p>}
          {success && <p className="text-green-600 text-sm mt-2">{success}</p>}

          <button
            type="submit"
            className="w-full mt-5 bg-[#293072] cursor-pointer hover:bg-[#293072] text-white font-semibold py-3 rounded-full transition duration-200"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
}
