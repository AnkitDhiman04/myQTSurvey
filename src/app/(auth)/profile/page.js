"use client";

import Image from "next/image";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { useState } from "react";
import Link from "next/link";

const Profile = () => {
  const router = useRouter();
  const { user, loading } = useSelector((state) => state.user);

  const [activeTab, setActiveTab] = useState("Profile");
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
    address: {
      address: "",
      city: "",
      country: "",
    },
    birthDate: "",
  });

  const [year, month, day] = formData.birthDate?.split("-") || ["", "", ""];

  useEffect(() => {
    if (user?.data) {
      const u = user.data;
      setFormData({
        firstName: u.firstName || "",
        lastName: u.lastName || "",
        email: u.email || "",
        age: u.age || "",
        gender: u.gender || "",
        birthDate: u.birthDate || "",
        address: {
          address: u.address?.address || "",
          city: u.address?.city || "",
          country: u.address?.country || "",
        },
      });
    } else {
      router.push("/");
    }
  }, [router,user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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
              <form className="">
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
                    <div className="grid grid-cols-1 gap-2">
                      <div className="grid grid-cols-3 gap-2">
                        {/* Month */}
                        <select
                          className="p-2 border rounded-lg border-gray-300"
                          value={
                            formData.birthDate
                              ? formData.birthDate.split("-")[1]
                              : ""
                          }
                          onChange={(e) => {
                            const [y, , d] = formData.birthDate?.split("-") || [
                              "",
                              "",
                              "",
                            ];
                            setFormData((prev) => ({
                              ...prev,
                              birthDate: `${y || ""}-${e.target.value}-${
                                d || ""
                              }`,
                            }));
                          }}
                        >
                          <option value="" disabled>
                            Month
                          </option>
                          {[
                            "1",
                            "2",
                            "3",
                            "4",
                            "5",
                            "6",
                            "7",
                            "8",
                            "9",
                            "10",
                            "11",
                            "12",
                          ].map((month) => (
                            <option key={month} value={month}>
                              {month}
                            </option>
                          ))}
                        </select>

                        {/* Day */}
                        <select
                          className="p-2 border rounded-lg border-gray-300"
                          value={
                            formData.birthDate
                              ? formData.birthDate.split("-")[2]
                              : ""
                          }
                          onChange={(e) => {
                            const [y, m] = formData.birthDate?.split("-") || [
                              "",
                              "",
                            ];
                            setFormData((prev) => ({
                              ...prev,
                              birthDate: `${y || ""}-${m || ""}-${
                                e.target.value
                              }`,
                            }));
                          }}
                        >
                          <option value="" disabled>
                            Day
                          </option>
                          {[...Array(31)].map((_, i) => (
                            <option key={i + 1} value={i + 1}>
                              {i + 1}
                            </option>
                          ))}
                        </select>

                        {/* Year */}
                        <select
                          className="p-2 border rounded-lg border-gray-300"
                          value={
                            formData.birthDate
                              ? formData.birthDate.split("-")[0]
                              : ""
                          }
                          onChange={(e) => {
                            const [, m, d] = formData.birthDate?.split("-") || [
                              "",
                              "",
                              "",
                            ];
                            setFormData((prev) => ({
                              ...prev,
                              birthDate: `${e.target.value}-${m || ""}-${
                                d || ""
                              }`,
                            }));
                          }}
                        >
                          <option value="" disabled>
                            Year
                          </option>
                          {[...Array(100)].map((_, i) => {
                            const year = new Date().getFullYear() - i;
                            return (
                              <option key={year} value={year}>
                                {year}
                              </option>
                            );
                          })}
                        </select>
                      </div>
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
                        value={formData.address.address}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            address: {
                              ...formData.address,
                              address: e.target.value,
                            },
                          })
                        }
                      />
                    </div>
                    {/* <div className="mt-2">
                      <label className="block mb-2 text-xs font-bold text-gray-500">
                        Address Line 2
                      </label>
                      <input
                        type="text"
                        placeholder="Address Line 2"
                        className="w-full p-2 border rounded-lg border-gray-300"
                        value={formData.address.address}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            address: {
                              ...formData.address,
                              address: e.target.value,
                            },
                          })
                        }
                      />
                    </div> */}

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
                          placeholder="State"
                          className="w-full p-2 border rounded-lg border-gray-300"
                          value={formData.address?.state}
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
                          value={formData.ein}
                          onChange={handleChange}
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
