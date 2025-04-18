"use client";

import React, { useState } from "react";

export default function WelcomePage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("First Name:", firstName);
    console.log("Last Name:", lastName);
  };

  return (
    <>
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-tr from-pink-600 via-red-500 to-yellow-500">
      <div className="text-center">
      
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-8">Welcome to GrabPoints!</h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white relative rounded-3xl p-8 shadow-lg max-w-full"
        >
          <img
            src="/images/bg-tilt-light.webp"
            className="absolute overflow-hidden h-[200px] md:h-[500px] left-[200px] md:left-[-600px] top-[10px] md:top-[-150px] z-[1] opacity-8"
            alt="Background"
          />
          <h2 className="text-lg font-semibold mb-4 text-left">What’s your first name?</h2>
          <div className="flex gap-3 mb-6 md:flex-row flex-col">
            <input
              type="text"
              placeholder="First Name"
              className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              className="flex-1 p-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-400"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="w-full mt-5 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 rounded-full transition duration-200"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
