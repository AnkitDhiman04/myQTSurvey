"use client";

import React, { useState, useEffect } from "react";
import { updateTempUserName, welcome } from "../../../lib/reducers/auth/auth";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import cookies from "js-cookie";
import Image from "next/image";

// import { getUser } from "@/lib/reducers/users/userReducer";

export default function WelcomePage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  const dispatch = useDispatch();
  const router = useRouter();

  // const { user, isAuthenticated } = useSelector((state) => state.auth);
  // useEffect(() => {
  //   if (user) {
  //     router.push("/signup");
  //   }
  // }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName) {
      alert("Please enter your name.");
      return;
    }

    try {
      dispatch(welcome({ firstName, lastName })).then((res) => {
        if (res.payload?.success) {
          // Cookies.set("token", res.payload?.token, { expires: 1 });
          localStorage.setItem("user", JSON.stringify(res.payload?.data));
          dispatch(getUser());
          router.push("/offers/complete_serveys");
        }
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     if (cookies.get("token") !== "") {
  //       router.push("/offers/complete_serveys");
  //     } else {
  //       router.push("/signup");
  //       alert("please signup agin");
  //     }
  //   }
  //   // dispatch(getUser())
  // }, [isAuthenticated, router, dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-tr from-pink-600 via-red-500 to-yellow-500">
      <div className="text-center">
        <h1 className="text-white text-3xl md:text-4xl font-bold mb-8">
          Welcome to QTSurvey!
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white relative rounded-3xl p-8 shadow-lg max-w-full"
        >
          <div className="relative overflow-hidden h-[200px] md:h-[500px] left-[200px] md:left-[-600px] top-[10px] md:top-[-150px] z-[1] opacity-80">
            <Image
              src="/images/bg-tilt-light.webp"
              alt="Background"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
          <h2 className="text-lg font-semibold mb-4 text-left">
            What’s your first name?
          </h2>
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

          {error && <p className="text-[#293072] text-sm mb-2">{error}</p>}
          {/* {signupError && <p className="text-red-600 text-sm mb-2">{signupError}</p>} */}

          <button
            type="submit"
            className="w-full mt-5 bg-[#293072] cursor-pointer hover:bg-[#293072] text-white font-semibold py-3 rounded-full transition duration-200"
          >
            {"Continue"}
          </button>
        </form>
      </div>
    </div>
  );
}
