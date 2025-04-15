"use client";

import { useState } from "react";
import SupportHeader from "../../Components/commonComponents/supportHeader";
import Footer from "../../Components/commonComponents/supportFooter";
import Link from "next/link";

export default function SupportRequestPage() {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    description: "",
    category: "",
  });


  const faqCardData = [
    {  logoImg: "/account-icon.png", title: "Account" ,subTittle:"Email, passwords, deactivations, and other account-related answers."},
    {  logoImg: "/earn-icon1.png", title: "Earn" ,subTittle:"Surveys, offers, videos, miscredits, and answers to other earning-related questions."},
    {  logoImg: "/referrals-icon.png", title: "Referrals" ,subTittle:"Referring friends, invite links, and how much you earn from referrals."},
    {  logoImg: "/cart-icon.png", title: "Rewards" ,subTittle:"Rewards store, specific reward questions, troubleshooting, and other reward inquiries."},
    {  logoImg: "/general-icon1.png", title: "General" ,subTittle:"Tips, how it works, notifications, technical questions and everything else."},
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add form submission logic
  };

  return (
    <>
      <SupportHeader />

      <div className="container max-w-[74rem] mx-auto mt-5 md:px-5 flex gap-2 items-center">
        <Link
          href="/"
          className="text-sm underline underline-offset-4 text-black"
        >
          GrabPoints
        </Link>
        <span>
          <img
            src="/rightArrow.svg"
            className="w-[15] h-[15]"
            style={{ color: "rgb(188, 195, 200)" }}
          />
        </span>
        <p className="text-sm text-gray-500">Submit a request</p>
      </div>


      <div className="max-w-xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-bold mb-8">Submit a Request</h1>

        <form onSubmit={handleSubmit} className="space-y-6 bg-white">
          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Your Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="w-full border border-black rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="subject"
              required
              value={formData.subject}
              onChange={handleChange}
              className="w-full border border-black rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>  

          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              rows="5"
              value={formData.description}
              onChange={handleChange}
              className="w-full border border-black rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-1">
              Category <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              required
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-black rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-red-500"
            >
              <option value="">-- Category --</option>
              <option value="account">Account Issue</option>
              <option value="payment">Payment Problem</option>
              <option value="offer">Offer Not Credited</option>
              <option value="technical">Technical Issue</option>
              <option value="other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-black mb-3">
              Attachments{" "}
              <span className="text-sm text-gray-400 ">(optional)</span>
            </label>
            <div className="px-30 py-20 rounded-xl  border border-dashed border-black">
              <input
                type="file"
                className="block w-full text-sm text-gray-500 "
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full text-white font-semibold py-2 rounded-full transition"
            style={{ backgroundColor: "rgb(236, 42, 77)" }}
          >
            Submit Request
          </button>
        </form>
      </div>

      <Footer />
    </>
  );
}
