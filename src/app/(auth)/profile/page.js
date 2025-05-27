"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Link from "next/link";
import { updateProfile } from "@/lib/reducers/users/userReducer";

const Profile = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  const [activeTab, setActiveTab] = useState("Profile");
  const [birthDate, setBirthDate] = useState(null);

  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [preferences, setPreferences] = useState({
    promotional: false,
    monthlyStatements: false,
    coFounder: false,
    pointsNotification: false,
    surveyInvite: false,
  });
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    age: "",
    gender: "",
    phone: "",
    address: {
      addressLine1: "",
      addressLine2: "",
      city: "",
      country: "",
      state: "",
      zip: "",
    },
    birthDate: "",
  });

  // const [year, month, day] = formData.birthDate?.split("-") || ["", "", ""];
  const [day, setDay] = useState("day");
  const [month, setMonth] = useState("month");
  const [year, setYear] = useState("year");

  useEffect(() => {
    if (user?.data) {
      const u = user.data;

      setFormData({
        firstName: u.firstName || "",
        lastName: u.lastName || "",
        email: u.email || "",
        age: u.age || "",
        gender: u.gender || "",
        phone: u.phone || "",
        birthDate: typeof u.birthDate === "string" ? u.birthDate : "",
        address: {
          addressLine1: u.address?.addressLine1 || "",
          addressLine2: u.address?.addressLine2 || "",
          city: u.address?.city || "",
          country: u.address?.country || "",
          state: u.address?.state || "",
          zip: u.address?.zip || "",
        },
      });

      // Safely parse birthDate
      //

      // Parse birthDate string "YYYY-MM-DD"
      if (u.birthDate && typeof u.birthDate === "string") {
        const [y, m, d] = u.birthDate.split("-");
        setYear(y);
        setMonth(m);
        setDay(d);
      } else {
        setYear("");
        setMonth("");
        setDay("");
      }
    } 
  }, [router, user]);

//   useEffect(() => {
//   if (birthDate) {
//     const date = new Date(birthDate);
//     setDay(String(date.getDate()).padStart(2, "0"));
//     setMonth(String(date.getMonth() + 1).padStart(2, "0")); // Months are 0-based
//     setYear(String(date.getFullYear()));
//   }
// }, [birthDate]);


  const handleChange = (e) => {
    const { name, value } = e.target;

    // Handle nested address fields separately
    if (
      name === "addressLine1" ||
      name === "addressLine2" ||
      name === "city" ||
      name === "state" ||
      name === "country"
    ) {
      setFormData((prev) => ({
        ...prev,
        address: {
          ...prev.address,
          [name]: value,
        },
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const number = "39375231";

  const handleCopy = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(number)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch((err) => {
          console.error("Clipboard API failed, using fallback", err);
          fallbackCopy(number);
        });
    } else {
      fallbackCopy(number);
    }
  };

  // Fallback using a temporary textarea
  const fallbackCopy = (text) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "absolute";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand("copy");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Fallback copy failed", err);
    }
    document.body.removeChild(textarea);
  };

  const tabs = ["Profile", "Wallets", "Notifications"];

  const handleToggle = (key) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));

    setTimeout(() => {
      setShowSuccessMessage(true);

      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    }, 3000);
  };

  // Call this function whenever any part of birth date changes
  const updateBirthDate = (d, m, y) => {
    if (d && m && y) {
      const birthDate = `${y}-${m}-${d}`;
      setFormData((prev) => ({
        ...prev,
        birthDate,
      }));
    }
  };
  // const updateBirthDate = (d, m, y) => {
  //   if (d && m && y) {
  //     // Pad month and day to 2 digits
  //     const day = d.toString().padStart(2, "0");
  //     const month = m.toString().padStart(2, "0");
  //     const year = y.toString();

  //     // Basic validation using Date object
  //     const date = new Date(`${year}-${month}-${day}`);
  //     if (
  //       date.getFullYear() === Number(year) &&
  //       date.getMonth() === Number(month) - 1 &&
  //       date.getDate() === Number(day)
  //     ) {
  //       const birthDate = `${year}-${month}-${day}`;
  //       setFormData((prev) => ({
  //         ...prev,
  //         birthDate,
  //       }));
  //       return;
  //     }
  //   }

  //   // If invalid or incomplete, clear birthDate
  //   setFormData((prev) => ({
  //     ...prev,
  //     birthDate: "",
  //   }));
  // };

//   function updateBirthDate(day, month, year) {
//   if (day && month && year) {
//     const date = new Date(`${year}-${month}-${day}`);
//     setBirthDate(date.getTime()); // or .toISOString() if storing string
//   }
// }


  const handleSubmit = (e) => {
  e.preventDefault();

  const payload = {
    ...formData,
    birthDate: new Date(
      parseInt(year),
      parseInt(month, 10) - 1,
      parseInt(day, 10)
    ).getTime(),
  };

  dispatch(updateProfile(payload));
};


  //   const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const birthDate = `${year}-${month}-${day}`;
  //     console.log("Submitting form with data:", { ...formData, birthDate }); // 👈 DEBUG LOG

  //   dispatch(updateProfile({ ...formData, birthDate }));
  // };

  return (
    <>
      <div className="w-full max-w-[640px] mx-auto pt-25 pb-10">
        <div className="flex flex-row justify-between mb-15">
          <div className="flex flex-col">
            <p className="text-xs font-bold text-gray-500">Your User ID</p>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold">{number}</h2>
              <button className="cursor-pointer" onClick={handleCopy}>
                <Image
                  src="/images/copy-icon.webp"
                  width={20}
                  height={20}
                  alt="Copy Icon"
                />
              </button>
              {copied && <span className="text-red-500 text-sm">Copied!</span>}
            </div>
          </div>
          <div className="flex gap-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-sm font-semibold cursor-pointer underline-offset-8 decoration-2 ${
                  activeTab === tab
                    ? "underline decoration-red-500"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        {/* Profile Tab */}
        {activeTab === "Profile" && (
          <div className="mx-auto bg-white space-y-6">
            <div className="mx-auto bg-white space-y-6">
              <form onSubmit={handleSubmit} className="">
                {/* Personal Info */}
                <div>
                  <h2 className="text-xl font-semibold mb-4">
                    Personal Information
                  </h2>

                  <label className="block mb-2 text-xs font-bold text-gray-500">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full p-2 border rounded-lg border-gray-300"
                    value={formData.email}
                    onChange={handleChange}
                    disabled
                  />

                  <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                      <label className="block mb-2 text-xs font-bold text-gray-500">
                        First Name
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        className="w-full p-2 border rounded-lg border-gray-300"
                        value={formData.firstName}
                        onChange={handleChange}
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-xs font-bold text-gray-500">
                        Last Name
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        className="w-full p-2 border rounded-lg border-gray-300"
                        value={formData.lastName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="block mb-2 text-xs font-bold text-gray-500">
                      Gender
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                      className="w-full p-2 border rounded-lg border-gray-300"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="mt-4">
                    <label className="block mb-2 text-xs font-bold text-gray-500">
                      Birthday
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <select
                        className="p-2 border rounded-lg border-gray-300"
                        value={month}
                        onChange={(e) => {
                          const m = e.target.value.padStart(2, "0");
                          setMonth(m);
                          updateBirthDate(day, m, year);
                        }}
                      >
                        <option value="" disabled>
                          Month
                        </option>
                        {[...Array(12)].map((_, i) => {
                          const val = String(i + 1).padStart(2, "0");
                          return (
                            <option key={val} value={val}>
                              {val}
                            </option>
                          );
                        })}
                      </select>

                      <select
                        className="p-2 border rounded-lg border-gray-300"
                        value={day}
                        onChange={(e) => {
                          const d = e.target.value.padStart(2, "0");
                          setDay(d);
                          updateBirthDate(d, month, year);
                        }}
                      >
                        <option value="" disabled>
                          Day
                        </option>
                        {[...Array(31)].map((_, i) => {
                          const val = String(i + 1).padStart(2, "0");
                          return (
                            <option key={val} value={val}>
                              {val}
                            </option>
                          );
                        })}
                      </select>

                      <select
                        className="p-2 border rounded-lg border-gray-300"
                        value={year}
                        onChange={(e) => {
                          const y = e.target.value;
                          setYear(y);
                          updateBirthDate(day, month, y);
                        }}
                      >
                        <option value="" disabled>
                          Year
                        </option>
                        {Array.from(
                          { length: 2025 - 1900 + 1 },
                          (_, i) => 2025 - i
                        ).map((yr) => (
                          <option key={yr} value={String(yr)}>
                            {yr}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    Please register a VoIP-free web phone. You agree to receive
                    a PIN verification by SMS/text. Message and data rates may
                    apply.
                  </p>

                  <div className="mt-2">
                    <label className="block mb-2 text-xs font-bold text-gray-500">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      className="w-full p-2 border rounded-lg border-gray-300"
                      placeholder="+91"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <h2 className="text-xl font-semibold mt-5 mb-4">Address</h2>

                  <div className="space-y-4">
                    <div className="mt-2">
                      <label className="block mb-2 text-xs font-bold text-gray-500">
                        Address Line 1
                      </label>
                      <input
                        type="text"
                        placeholder="Address Line 1"
                        className="w-full p-2 border rounded-lg border-gray-300"
                        value={formData.address.addressLine1}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            address: {
                              ...formData.address,
                              addressLine1: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                    <div className="mt-2">
                      <label className="block mb-2 text-xs font-bold text-gray-500">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        placeholder="Address Line 2"
                        className="w-full p-2 border rounded-lg border-gray-300"
                        value={formData.address.addressLine2}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            address: {
                              ...formData.address,
                              addressLine2: e.target.value,
                            },
                          })
                        }
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      <div className="mt-2">
                        <label className="block mb-2 text-xs font-bold text-gray-500">
                          City
                        </label>
                        <input
                          type="text"
                          placeholder="City"
                          className="w-full p-2 border rounded-lg border-gray-300"
                          value={formData.address.city}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              address: {
                                ...formData.address,
                                city: e.target.value,
                              },
                            })
                          }
                        />
                      </div>

                      <div className="mt-2">
                        <label className="block mb-2 text-xs font-bold text-gray-500">
                          State
                        </label>
                        <input
                          type="text"
                          name="State"
                          className="w-full p-2 border rounded-lg border-gray-300"
                          value={formData.address.state}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              address: {
                                ...formData.address,
                                state: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="mt-2">
                        <label className="block mb-2 text-xs font-bold text-gray-500">
                          Zip Code
                        </label>
                        <input
                          type="text"
                          placeholder="Zip Code"
                          className="w-full p-2 border rounded-lg border-gray-300"
                          value={formData.address.zip}
                          // onChange={handleChange}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              address: {
                                ...formData.address,
                                zip: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                      <div className="mt-2">
                        <label className="block mb-2 text-xs font-bold text-gray-500">
                          Country
                        </label>
                        <input
                          type="text"
                          placeholder="Country"
                          className="w-full p-2 border rounded-lg border-gray-300"
                          value={formData.address.country}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              address: {
                                ...formData.address,
                                country: e.target.value,
                              },
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full cursor-pointer bg-gray-400 hover:bg-gray-500 text-white font-semibold mt-5 py-2 px-4 rounded-lg border-gray-300"
                >
                  Save
                </button>

                <p className="text-center text-sm mt-2 text-gray-500">
                  If you wish to delete your account, click here.
                </p>
              </form>
            </div>
          </div>
        )}

        {/* Wallets Tab */}
        {activeTab === "Wallets" && (
          <div className="flex justify-between">
            <p className="text-md text-gray-500 mb-3">
              PayPal - Ensure the name matches your account name to prevent
              reward delays and potential suspension.
            </p>
            <Link
              href="#"
              className="bg-blue-500 min-w-[200px] flex justify-center items-center px-5 py-2 gap-3 rounded-4xl"
            >
              <Image
                src="/images/paypalWhiteIcon.webp"
                alt="Copy Icon"
                width={10}
                height={10}
                className="w-5 h-5"
              />
              <span className="font-bold text-xs text-white">
                Connect with Paypal
              </span>
            </Link>
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === "Notifications" && (
          <div className="">
            {showSuccessMessage && (
              <p className="text-sm text-red-600 mb-5">
                Preferences successfully updated!
              </p>
            )}
            {[
              { label: "Promotional Emails", key: "promotional" },
              { label: "Monthly Statements Emails", key: "monthlyStatements" },
              { label: "Email from the Co-Founder", key: "coFounder" },
              {
                label: "Points Notification Emails",
                key: "pointsNotification",
              },
              { label: "Survey Invite Emails", key: "surveyInvite" },
            ].map(({ label, key }) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-sm text-gray-700 font-bold mb-3">
                  {label}
                </span>
                <button
                  onClick={() => handleToggle(key)}
                  className={`relative inline-flex h-6 w-11 mb-3 items-center rounded-full transition-colors duration-300 ${
                    preferences[key] ? "bg-red-600" : "bg-gray-500"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
                      preferences[key] ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Profile;
