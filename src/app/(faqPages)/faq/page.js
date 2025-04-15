"use client";

import { useState } from "react";
import SupportHeader from "../../../Components/commonComponents/supportHeader";
import Footer from "../../../Components/commonComponents/supportFooter";
import Card from "../../../Components/commonComponents/FaqpageCard";
import Link from "next/link";
import FAQ from "../../../Components/commonComponents/FaqSection";

export default function SupportRequestPage() {
  const [formData, setFormData] = useState({
    email: "",
    subject: "",
    description: "",
    category: "",
  });

  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const faqCardData = [
    {
      urls: "account",
      logoImg: "/images/account-icon.png",
      title: "Account",
      subTittle:
        "Email, passwords, deactivations, and other account-related answers.",
    },
    {
      urls: "earn",
      logoImg: "/images/earn-icon1.png",
      title: "Earn",
      subTittle:
        "Surveys, offers, videos, miscredits, and answers to other earning-related questions.",
    },
    {
      urls: "#",
      logoImg: "/images/referrals-icon.png",
      title: "Referrals",
      subTittle:
        "Referring friends, invite links, and how much you earn from referrals.",
    },
    {
      urls: "#",
      logoImg: "/images/cart-icon.png",
      title: "Rewards",
      subTittle:
        "Rewards store, specific reward questions, troubleshooting, and other reward inquiries.",
    },
    {
      urls: "general",
      logoImg: "/images/general-icon1.png",
      title: "General",
      subTittle:
        "Tips, how it works, notifications, technical questions and everything else.",
    },
  ];

  const faqData = [
    {
      question: "When will I receive my reward?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "How many points do I need to claim a reward?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "Why do I receive an error message when redeeming a reward?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "Why have I not received an approved rewards?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "Can I cancel my redemption?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "What was my reward disapproved?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
  ];

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData({ ...formData, [name]: value });
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Form submitted:", formData);
  //   // Add form submission logic
  // };

  return (
    <>
      <SupportHeader />

      <div className="container max-w-[74rem] md:px-5 mx-auto flex flex-wrap justify-center items-center py-15">
        <div className="flex flex-wrap justify-center items-center gap-10 ">
          {/* <Card logoImg={} tittle={} subTittle={}/> */}
          {faqCardData.map((item, idx) => (
            <Card
              key={idx}
              logoImg={item.logoImg}
              tittle={item.title}
              subTittle={item.subTittle}
              cardUrl={item.urls}
            />
          ))}
        </div>
      </div>

      <div
        className=" w-full pt-5 pb-15"
        style={{ background: "rgb(247, 247, 247)" }}
      >
        <div className="w-full max-w-[1300px] mx-auto flex flex-col items-center py-8 px-4">
          <h2 className="text-4xl font-bold mb-10">Rewards FAQ</h2>
          {faqData.map((item, index) => {
            return (
              <FAQ
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
            );
          })}
        </div>
      </div>

      <Footer />
    </>
  );
}
