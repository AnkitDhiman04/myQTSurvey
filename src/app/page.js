"use client";

import Link from "next/link";
import main from "./styels.module.css";
import SignUp from "./SignUpForm/SignUp.js";
import SecondSection from "./SecondSection/SecondSection";
import RewardsSection from "./RewardSection/RewardsSection";
import FaqSection from "./Components/FaqSection";
import LiveCashouts from "./LiveCashout/LiveCashOut";
import { useState } from "react";


export default function Home() {

const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };
  
  const faqData = [
    {
      question: "How do surveys work?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question:
        "Missing Survey Points? Here's How to Contact Survey Providers and Get Help",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "How many points can you earn in 1 day?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "How do I convert points into cash?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "When will I receive my reward?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
  ];

  const fakeCashouts = [
    {
      user: "PayPal Inter..",
      amount: "$5.00",
      method: "PayPal",
      flag: "/paypal.jpg",
      // icon: '/icons/paypal.png',
      // time: 'a few seconds ago',
    },
    {
      user: "Amazon..",
      amount: "$10.00",
      method: "Amazon",
      flag: "/amazon.jpg",
      // icon: '/icons/amazon.png',
      // time: '1 minute ago',
    },
    {
      user: "Paytm..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/gift-card.jpg",
      // icon: '/icons/paytm.png',
      // time: '3 minutes ago',
    },
    {
      user: "Flipkart",
      amount: "$3.00",
      method: "Flipkart..",
      flag: "/flipkart.jpg",
      // icon: '/icons/paytm.png',
      // time: '3 minutes ago',
    },
    {
      user: "Lazada..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/lazada.webp",
      // icon: '/icons/paytm.png',
      // time: '3 minutes ago',
    },
    {
      user: "Visa..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/visa.webp",
      // icon: '/icons/paytm.png',
      // time: '3 minutes ago',
    },
  ];

  return (
    <>
      <LiveCashouts>
        {fakeCashouts.map((item, index) => (
          <div
            key={index}
            className="min-w-[200px] mx-[3px] px-2 py-1 flex justify-between  bg-gray-50 rounded-xl shadow-sm border border-gray-200"
          >
            <div className="flex items-center justify-center gap-3 ">
              <img src={item.flag} alt="flag" className="w-8 h-6 rounded-md" />
              <span className="text-sm font-semibold text-gray-800">
                {item.user}
              </span>
            </div>
            <div className="flex items-center font-medium gap-2 text-sm text-black">
              {/* <img src={item.icon} alt={item.method} className="w-5 h-5" /> */}
              <span>{item.amount}</span>
            </div>
            {/* <p className="text-xs text-gray-400 mt-1">{item.time}</p> */}
          </div>
        ))}
      </LiveCashouts>

      <div
        className={`container mx-auto flex flex-col lg:flex-row items-center ${main.first_sec}`}
      >
        <img src="/bg-opaque.webp" alt="Logo" className={main.firstimg} />

        <div className={main.left}>
          <h1
            className={`text-[40px] md:text-[56px] font-bold leading-[114%] ${main.get_paid_title}`}
          >
            Earn Free Cash and Gift <br className="md:block hidden" /> Cards by
            <span className="text-[var(--text-color-red)]">Taking Surveys</span>
          </h1>
          <p className={main.info}>
            Join millions of users and make money by just taking surveys!
          </p>
          <div className={` ${main.stats} ${main.desktop}`}>
            <div className={main.stat_item}>
              <img
                src="/earn-servey.svg"
                alt="Logo"
                width={50}
                height={10}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Earn up to
                  <span
                    className="text-[var(--text-color-red)] font-bold"
                  >
                    {" "}
                    ₹430{" "}
                  </span>
                  per survey
                </div>
                <div>1,074 surveys available in India</div>
              </div>
            </div>
            <div className={main.stat_item}>
              <img
                src="/avg-earn.svg"
                alt="Logo"
                width={50}
                height={10}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Average user earnings yesterday:
                  <span
                    className="text-[var(--text-color-red)] font-bold"
                  >
                    {" "}
                    ₹1,040{" "}
                  </span>
                </div>
                <div>Payouts starting from ₹300</div>
              </div>
            </div>
            <div
              className={`items-center md:items-start ${main.trustpilot} ${main.desktop}`}
            >
              <img
                src="/trustpilot-stars.webp"
                alt="Logo"
                width={150}
                height={50}
                className={main.starsimg}
              />

              <div className={main.stat_text}>
                <Link href="/">
                  <span>
                    See our <strong>5,118</strong> reviews on
                  </span>
                  <img
                    src="/star-text.svg"
                    alt="Logo"
                    width={80}
                    height={20}
                    className={main.starTxtImg}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-5 md:mt-0 ${main.right}`}>
          <div className={main.right_inner_section}>
            <SignUp />
          </div>
        </div>

        <div className={`${main.stats} ${main.mobile}`}></div>
      </div>

      <SecondSection />

      <RewardsSection />

      {/* FAQ section its css in global */}
      <div className="faq_sec">
        <div className="container w-full max-w-[1400px] mx-auto flex flex-col items-center py-8 px-4">
          <h2 className="text-[32px] md:text-[40px] font-bold mb-6 ">
            Frequently Asked Questions
          </h2>
          {faqData.map((item, idx) => {
            // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />
            const [expanded, setExpanded] = useState(null); // lifted state

            return(<FaqSection
          key={index}
            question={item.question}
            answer={item.answer}
            isOpen={openIndex === index}
            onClick={() => handleToggle(index)}
        />
          )
})}
          
        </div>
      </div>
    </>
  );
}
