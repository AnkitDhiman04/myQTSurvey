"use client";

import React, { useState, useEffect } from "react";
import { updateTempUserName, welcome } from "../../../lib/reducers/auth/auth";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import cookies from "js-cookie";
import Image from "next/image";
import { getUser, updateName } from "@/lib/reducers/users/userReducer";

// import { getUser } from "@/lib/reducers/users/userReducer";

export default function WelcomePage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [error, setError] = useState("");
  // const [loading, setLoading] = useState(true);
  // const [showVerifyPopup, setShowVerifyPopup] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();

  const { user } = useSelector((state) => state.user);
  
   useEffect(() => {
    if (user && user.data) {
      setFirstName(user.data.firstName || ''); 
      setLastName(user.data.lastName || '');
    }
  }, [user]);
  
  //   useEffect(() => {
  //   const checkUser = async () => {
  //     const res = await dispatch(getUser());

  //     const u = res?.payload?.data;

  //     // If no user or no token, redirect to signup
  //     if (!res.payload?.success || !u) {
  //       router.push("/signup");
  //       return;
  //     }

  //     // If not verified, show popup
  //     if (!u.isVerified) {
  //       setShowVerifyPopup(true);
  //     }

  //     // Set initial name values
  //     setFirstName(u.firstName || "");
  //     setLastName(u.lastName || "");
  //     setLoading(false);
  //   };

  //   checkUser();
  // }, [dispatch, router]);

  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!firstName || !lastName) {
      alert("Please enter your name.");
      return;
    }

    try {
      dispatch(updateName({ firstName, lastName })).then((res) => {
        if (res.payload?.success) {
          // Cookies.set("token", res.payload?.token, { expires: 1 });
          localStorage.setItem("user", JSON.stringify(res.payload?.data));
          dispatch(getUser());
          router.push("/about-me");
        }
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    }
  };

  // const handleReload = async () => {
  //   const res = await dispatch(getUser());

  //   const u = res?.payload?.data;

  //   if (u?.isVerified) {
  //     setShowVerifyPopup(false);
  //   } else {
  //     router.push("/signup");
  //   }
  // };

  // if (loading) {
  //   return null; // or a loading spinner
  // }


  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="text-center">
        <h1 className="text-black text-3xl md:text-4xl font-bold mb-8">
          Welcome to QTSurvey!
        </h1>
        <form
          onSubmit={handleSubmit}
          className="bg-white relative rounded-3xl p-8 shadow-lg max-w-full"
        >
          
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
            {/* Verification Popup Modal */}
{/*{showVerifyPopup && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white w-[90%] max-w-md rounded-xl shadow-lg p-6 text-center">
            <h2 className="text-xl font-bold mb-4 text-[#293072]">
              Please Verify Your Email
            </h2>
            <p className="mb-4 text-gray-700">
              Please verify your account using the link sent to your email.
              <br />
              After verifying, click the button below to continue.
            </p>
            <button
              onClick={handleReload}
              className="bg-[#293072] text-white font-semibold py-2 px-6 rounded-full hover:bg-[#1e265e] transition"
            >
              Reload
            </button>
          </div>
        </div>
      )}
*/}
    </div>
  );
}
