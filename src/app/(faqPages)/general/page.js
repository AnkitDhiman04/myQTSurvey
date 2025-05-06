"use client";

import Footer from "../../../Components/commonComponents/supportFooter";
import SupportHeader from "../../../Components/commonComponents/supportHeader";
import FaqSection from "../../../Components/commonComponents/FaqSection";
import Link from "next/link";
import { useState } from "react";

export default function General() {
  const [openIndex1, setOpenIndex1] = useState(null);
  const [openIndex2, setOpenIndex2] = useState(null);
  const [openIndex3, setOpenIndex3] = useState(null);

  const handleToggle1 = (index) => {
    setOpenIndex1((prev) => (prev === index ? null : index));
  };
  const handleToggle2 = (index) => {
    setOpenIndex2((prev) => (prev === index ? null : index));
  };
  const handleToggle3 = (index) => {
    setOpenIndex3((prev) => (prev === index ? null : index));
  };
  

  const generalData = [
    {
      question: "How do I stop notifications from appearing?",
      answer:
      `
      <p>To manage your notifications, kindly click on the support link below depending on your browser.</p>
      `  
      ,
    },
    {
      question: "Do you have a mobile app?",
      answer:
        `<p>GrabPoints is a mobile application available for both Android and iOS devices that offers users a convenient and rewarding way to earn points and redeem them for exciting rewards. With its user-friendly interface and diverse earning options, GrabPoints has become a popular choice for individuals looking to make money online. </p>`,
    },
    {
      question: "Why do I receive an error message when redeeming a reward?",
      answer:
        "The majority of the rewards are sent within 1-2 business days (excluding holidays and weekends). Once the first 1-2 rewards are sent, each thereafter is sent within minutes.",
    },
    {
      question: "How does GrabPoints work?",
      answer:
      `
      <p>GrabPoints is a rewards-based community that compensates users for completing actions online.</p>
      `
    },
    {
      question: "How do I submit a ticket?",
      answer:
      `
      <p>While GrabPoints offer a generally good experience for our users, there could be some hiccups from time to time. We are working with multiple survey partners and some issues may arise from either or both sides. In case that you an have issue, our support center is always ready to help.</p>
      `
    },
    
  ];
  
  const technicalData = [
    {
      question: "How do I add to my home screen on my mobile device?",
      answer:
      `
      <p>You may add website shortcuts to the home screen of your mobile device. Our site provides the same experience as an app. </p>
      `  
      ,
    },
    {
      question: "How do I take screenshots?",
      answer:
        `<p>To take a screenshot on an Android device, press the power button and volume down button at the same time. You’ll see the screen flash, and a notification will confirm that the screenshot was captured. You can then find the image in your device’s Gallery app.</p>`,
    },
    {
      question: "How do I record a video of my screen?",
      answer:
        "Included with the latest MacOS Mojave update is a new feature allowing you to record video of your screen as well as take screenshots with the MacOS screen capture tool. If you are running the latest version of MacOS, here are how to do it.",
    },
    {
      question: "Why am I getting a white screen when I try to access the site?",
      answer:
      "If you experience this issue, please submit a ticket but before doing so, please gather some technical details so we can investigate."
    },
    {
      question: "Why am I getting a blocked error message when I try to access the site?",
      answer:
      "You may be receiving this message for two possible reasons. First, the site might currently be unavailable in your country, which restricts access based on your location. Second, you may have been temporarily limited due to too many login attempts. If you believe the issue is related to login attempts, it&rsquo;s best to submit a support ticket so the team can assist you further."
    },
    {
      question: "How do I hack the system to get more points?",
      answer:
      "Any attempts to circumvent the system will result to immediate suspension. In addition, any attempts to open additional accounts will result to suspension as well."
    },
    
  ];

  const tipsData = [
    {
      question: "How do I earn free Robux in Roblox?",
      answer:
      "To earn Robux, you must earn points and redeem a Roblox gift card. You need at least 11,000 points to redeem a Roblox gift card. " 
      ,
    },
    {
      question: "How do I earn free VBucks in Fortnite?",
      answer:
        "To get VBucks, you must earn at least 10,800 points to redeem a Play Store / iTunes card. "
      ,
    },
    
    
  ];

  return (
    <>
      <SupportHeader />

      <div className="container max-w-[67rem] mx-auto mt-5 flex gap-2 items-center justify-center md:justify-start">
        <Link
          href="/"
          className="text-sm underline underline-offset-4 text-black"
        >
          GrabPoints
        </Link>
        <span>
          <img
            src="/images/rightArrow.svg"
            className="w-[15] h-[15]"
            style={{ color: "rgb(188, 195, 200)" }}
          />
        </span>
        <p className="text-sm text-gray-500">Submit a request</p>
      </div>

      <div className="w-full  pt-5 pb-15">
        <div className="w-full max-w-[67rem] mx-auto flex flex-col py-8 px-4">
          <h2 className="text-4xl font-bold mb-10">General</h2>
          <h2 className="text-3xl font-bold mt-10 mb-5">General</h2>

          <div className="space-y-4">
                      {generalData.map((item, index) => {
                        // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />
          
                        return (
                          <FaqSection
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex1 === index}
                            onClick={() => handleToggle1(index)}
                          />
                        );
                      })}
                    </div>

          <h2 className="text-3xl font-bold mt-10 mb-5">Technical</h2>

          <div className="space-y-4">
                      {technicalData.map((item, index) => {
                        // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />
          
                        return (
                          <FaqSection
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex2 === index}
                            onClick={() => handleToggle2(index)}
                          />
                        );
                      })}
                    </div>

          <h2 className="text-3xl font-bold mt-10 mb-5">Tips</h2>

          <div className="space-y-4">
                      {tipsData.map((item, index) => {
                        // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />
          
                        return (
                          <FaqSection
                            key={index}
                            question={item.question}
                            answer={item.answer}
                            isOpen={openIndex3 === index}
                            onClick={() => handleToggle3(index)}
                          />
                        );
                      })}
                    </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
