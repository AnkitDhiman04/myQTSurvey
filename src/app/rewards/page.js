"use client";

// import { useState } from "react";
import FAQ from "../Components/FaqSection";
import RewardCard from "../RewardSection/RewardCard";

export default function RewardPage() {
  const rewards = [
    { name: "PayPal", img: "/paypal.jpg", range: "$3 – $200" },
    { name: "Amazon Pay India", img: "/amazon.jpg", range: "₹400 – ₹10,000" },
    { name: "Flipkart", img: "/flipkart.jpg", range: "₹400 – ₹10,000" },
    {
      name: "Amazon Shopping Voucher",
      img: "/amazon-voucher.jpg",
      range: "₹400 – ₹10,000",
    },
    { name: "Myntra", img: "/myntra.webp", range: "₹400 – ₹10,000" },
    { name: "Google Play IN", img: "/playStore.webp", range: "₹400 – ₹5,000" },
    { name: "Zepto", img: "/zepto.webp", range: "₹400 – ₹10,000" },
    { name: "BookMyShow", img: "/bookmyshow.webp", range: "₹300 – ₹1,000" },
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

  return (
    <section className={` pt-30 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        
        {/* first section */}
        <div className="pro_tip_section flex flex-col gap-7">
          <div
            className="border border-dashed p-5 rounded-2xl flex flex-col gap-3"
            style={{
              backgroundColor: "rgb(244, 249, 255)",
              borderColor: "rgb(187, 213, 244)",
            }}
          >
            <div className="flex gap-2 items-center">
              <img src="/proTip.svg" className="w-4 h-4" />
              <h2
                className="text-base font-semibold"
                style={{ color: "rgb(27, 131, 255)" }}
              >
                PRO TIP
              </h2>
            </div>
            <p className="text-sm">
              GrabPoints offers hundreds of rewards—including Visa, PayPal, ACH,
              and Venmo—so you can choose the option that’s right for you. Once
              you reach 3,000 points (equivalent to $3), you can redeem
              instantly and start enjoying your earnings right away!
            </p>
          </div>
        </div>

        {/* second section */}
        <div className="pro_tip_section flex flex-col gap-7 pt-8 pb-2">
          <div className="pro_tip_section flex gap-2 items-center justify-center md:justify-start">
            <h1 className="text-[28px] md:text-4xl font-semibold">Rewards</h1>
            <span>
              <img src="/Qmark.svg" className="w-7 h-7" />
            </span>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            <div className="w-full max-w-[1400px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-[10px]">
              {rewards.map((item, idx) => (
                <RewardCard
                  key={idx}
                  img={item.img}
                  name={item.name}
                  range={item.range}
                />
              ))}
            </div>
          </div>
        </div>

        {/* third section right and left button */}
        <div className="flex justify-end gap-3 items-center pt-5">
          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(234, 235, 237)" }}
          >
            <img
              src="/leftArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
          </button>
          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(243, 53, 82)" }}
          >
            <img
              src="/rightArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
          </button>
        </div>

        {/* fourth section */}
        <div className="py-5 ">
          <h2 className="font-bold text-2xl">
            How to Redeem Your GrabPoints Rewards
          </h2>
          <ul className="list-decimal ps-4 pt-1">
            <li className="pt-4">
              <span className="font-bold">Profile Mismatch</span> <br />
              <p className="pt-1">
                You only need 3,000 points to cash out, which translates to $3.
                Hitting this goal is quick and straightforward, so you can enjoy
                your rewards sooner.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">Incomplete or Rushed Responses</span>{" "}
              <br />
              <p className="pt-1">
                From digital gift cards to cash options like Visa, PayPal, ACH,
                and Venmo, GrabPoints provides a wide range of reward choices to
                fit your preferences.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">
                Inaccurate or Misleading Information
              </span>{" "}
              <br />
              <p className="pt-1">
                Once you’ve accumulated enough points, redeem them right
                away—rewards are delivered quickly, so there’s no long waiting
                period to access your earnings.
              </p>
            </li>
            <p className="py-3">
              Whether you prefer cash or gift cards, pick the reward that best
              suits your lifestyle. With multiple payout methods available,
              you’re in control of how you enjoy your GrabPoints earnings.
            </p>
          </ul>
        </div>
      </div>

      {/* fifth section */}
      <div
        className=" w-full pt-5 pb-15"
        style={{ background: "rgb(247, 247, 247)" }}
      >
        <div className="w-full max-w-[1300px] mx-auto flex flex-col items-center py-8 px-4">
          <h2 className="text-4xl font-bold mb-10">Rewards FAQ</h2>
          {faqData.map((item, idx) => (
            <FAQ key={idx} faqQus={item.question} faqAns={item.answer} />
          ))}
        </div>
      </div>
    </section>
  );
}
