"use client";

import Link from "next/link";
import main from "./styels.module.css";
import SecondSection from "../Components/homeSection/SecondSection/SecondSection";
import RewardsSection from "../Components/homeSection/RewardSection/RewardsSection";
import FaqSection from "../Components/commonComponents/FaqSection";
import LiveCashouts from "../Components/homeSection/LiveCashout/LiveCashOut";
import MobileSlider from "../Components/homeSection/mobileSlider/slider";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { useRouter } from 'next/navigation';
import SignupForm from "./(auth)/signup/signupForm";


export default function Home() {
   const router = useRouter();
  
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const { user,loading } = useSelector((state) => state.LoadUser);
  useEffect(() => {
        if (user) {
          router.push('/offers/complete_serveys');
        }
      }, [user]);


  const faqData = [
    {
      question: "How do surveys work?",
      answer:
        "Earn points each time you take a survey. You can use these points to claim various types of digital rewards such as gift cards. ",
    },
    {
      question:
        "Missing Survey Points? Here's How to Contact Survey Providers and Get Help",
      answer:
        "It can be frustrating to complete a survey and not receive the promised points or rewards. This may occur due to technical issues, incomplete survey responses, or delayed processing times. If this happens, it's best to reach out to the survey company's customer service and provide proof of completion to resolve the issue.",
    },
    {
      question: "How many points can you earn in 1 day?",
      answer:
        "The possibilities are limitless as long as you persevere completing tasks! We have active members earning up to 20,000 points per day! Check out the 'Leaderboard' and 'Live Feed' section to get an idea of how much users are earning.",
    },
    {
      question: "How do I convert points into cash?",
      answer:
        "Follow this step-by-step process to convert your points into cash.",
    },
    {
      question: "When will I receive my reward?",
      answer:
        "Majority of the rewards are sent within 1-3 business days (excluding holidays and weekends). However, there are some rewards that may take up to 4 business days. If there are cases wherein there is a change in the availability of the requested reward, you will definitely be notified via email.",
    },
  ];

  const fakeCashouts = [
    {
      user: "PayPal Inter..",
      amount: "$5.00",
      method: "PayPal",
      flag: "/images/paypal.jpg",
    },
    {
      user: "Amazon..",
      amount: "$10.00",
      method: "Amazon",
      flag: "/images/amazon.jpg",
    },
    {
      user: "Paytm..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/images/gift-card.jpg",
    },
    {
      user: "Flipkart",
      amount: "$3.00",
      method: "Flipkart..",
      flag: "/images/flipkart.jpg",
    },
    {
      user: "Lazada..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/images/lazada.webp",
    },
    {
      user: "Visa..",
      amount: "$3.00",
      method: "Paytm",
      flag: "/images/visa.webp",
    },
  ];

  return (
    <>
      {/* <LiveCashouts>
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
              <span>{item.amount}</span>
            </div>
          </div>
        ))}
      </LiveCashouts> */}
      <div className="w-full px-10 lg:px-0 bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div
        className={`w-full max-w-[1080px] mx-auto flex flex-col lg:flex-row items-center  ${main.first_sec}`}
      >
       

        <div className={main.left}>
          <h1
            className={`text-[40px] md:text-[56px] font-bold leading-[114%] ${main.get_paid_title}`}
          >
            Earn Free Cash and Gift <br className="md:block hidden" /> Cards by
            <span className="text-[var(--text-color-red)]"> Taking Surveys</span>
          </h1>
          <p className={main.info}>
            Join millions of users and make money by just taking surveys!
          </p>
          <div className={` ${main.stats} ${main.desktop}`}>
            <div className={main.stat_item}>
              <img
                src="/images/Frame.svg"
                alt="Logo"
                width={32}
                height={32}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Earn up to
                  <span className="text-[var(--text-color-red)] font-bold">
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
                src="/images/Group4.svg"
                alt="Logo"
                width={32}
                height={32}
                className={main.servImg}
              />
              <div className={main.right}>
                <div>
                  Average user earnings yesterday:
                  <span className="text-[var(--text-color-red)] font-bold">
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
                src="/images/stars.png"
                alt="Logo"
                width={150}
                height={50}
                className={main.starsimg}
              />

              <div className={`pb-10 lg:pb-0 ${main.stat_text}`}>
                <Link href="/">
                  <span>
                    See our <strong>5,118</strong> reviews on
                  </span>
                  <img
                    src="/images/single-star.png"
                    alt="Logo"
                    width={80}
                    height={20}
                    className={` ${main.starTxtImg}`}
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className={`mt-5 md:mt-0 ${main.right}`}>
          <div className={main.right_inner_section}>
            <SignupForm tittle={"Join for Free"}/>
          </div>
        </div>

        <div className={`${main.stats} ${main.mobile}`}></div>
      </div>
      </div>
      <SecondSection />

      <RewardsSection />

      <div className="md:hidden">
        <MobileSlider>
          {fakeCashouts.map((item, index) => (
            <div
              key={index}
              className="min-w-[200px] mx-[3px] px-2 py-1 flex justify-between  bg-gray-50 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-center gap-3 ">
                <img
                  src={item.flag}
                  alt="flag"
                  className="w-8 h-6 rounded-md"
                />
                <span className="text-sm font-semibold text-gray-800">
                  {item.user}
                </span>
              </div>
              <div className="flex items-center font-medium gap-2 text-sm text-black">
                <span>{item.amount}</span>
              </div>
            </div>
          ))}
        </MobileSlider>
      </div>

      {/* FAQ section its css in global */}
      <div className="faq_sec">
        <div className="container w-full max-w-[1400px] mx-auto px-10 lg:px-0 flex flex-col items-center">
          <h2 className="text-[32px] md:text-[40px] font-bold mb-20 mt-5">
            Frequently Asked Questions
          </h2>
          {faqData.map((item, index) => {
            return (
              <FaqSection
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
    </>
  );
}
