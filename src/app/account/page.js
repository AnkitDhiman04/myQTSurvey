// import Footer from "../Components/supportFooter";
// import SupportHeader from "../Components/supportHeader";

'use client';

import { useState } from 'react';
import Link from "next/link";
import FaqSection from "../components/faqComp"

export default function Account() {


  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  const faqData = [
    {
      question: "I can't log in, what should I do?",
      answer:
        `
        <p>Logins may sometimes fail due to various reasons. Here are the solutions we can offer.</p>

<h3>Forgot Your Password</h3>
<p>If you forgot your password, please follow the instructions below to reset your password:</p>
<ol class="list-decimal ml-5">
  <li>Click <strong>"Forgot Password"</strong> on the login screen.</li>
  <li>Enter your registered email and click <strong>"Send Password"</strong></li>
  <li>Open your email and click the <strong>"Reset Password"</strong> link in the email we sent you.</li>
  <li>Enter your new password and click <strong>"Submit."</strong></li>
</ol>



<p><strong>Note:</strong> If you had five or more incorrect login attempts in a short period of time, wait one hour before attempting to log in again.</p>

<p>If the above has failed, you may be blocked by our security system. In this case, please <a href="/support" class="text-blue-600 underline">submit a ticket</a>.</p>

<h3>We Are Unable To Process Your Request</h3>
<p>Our automated security system has discovered an anomaly within your account. Please try the following:</p>
<ul class="list-disc ml-5">
  <li>Make sure that you are <strong>NOT</strong> connected to any VPNs or proxies. If you are, disconnect immediately and attempt to log in again.</li>
  <li>Check that there are <strong>NO</strong> extensions, software, or devices hiding your location or masking your IP.</li>
</ul>
<p>If you are still having issues, please <a href="/support" class="text-blue-600 underline">submit a ticket</a>.</p>

<h3>Your Account Has Been Flagged for Suspicious Activity</h3>
<p>Contact support if you receive this error. You are receiving this error because you may have logged in through a country other than the country you signed up in. When creating the ticket, please include the reason why a different country was detected.</p>

        `,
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
    <>
      {/* <SupportHeader /> */}

      <div className="container max-w-[74rem] mx-auto mt-5 flex gap-2 items-center">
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

      <div className="w-full  pt-5 pb-15">
        <div className="w-full max-w-[74rem] mx-auto flex flex-col py-8 px-4">
          <h2 className="text-4xl font-bold mb-10">Account</h2>
          <h2 className="text-2xl font-bold mb-4">My Account</h2>

          <div className="space-y-4">
            {faqData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />


              return (<FaqSection
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
              )
            })}
          </div>

          {/* <div className="">
            <div className="border border-gray-400 p-7 rounded-t-2xl">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 rounded-b-2xl">
              I can&apos;t log in, what should I do?
            </div>
          </div> */}

          <div className="py-5 font-bold text-md flex justify-end pt-12">
            <Link href="#" >See all 14 articles <span className="text-red-500 text-xl font-bold"> →</span></Link>
          </div>

          <h2 className="text-2xl font-bold my-4">Phone & Email Verification</h2>

          <div className="space-y-4">
            {faqData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />


              return (<FaqSection
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
              )
            })}
          </div>

          {/* <div className="mb-8">
            <div className="border border-gray-400 p-7 rounded-t-2xl">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 rounded-b-2xl">
              I can&apos;t log in, what should I do?
            </div>
          </div> */}


          <h2 className="text-2xl font-bold my-4 pt-10">Points</h2>

          <div className="space-y-4">
            {faqData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />


              return (<FaqSection
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
              )
            })}
          </div>

          {/* <div className="mb-8">
            <div className="border border-gray-400 p-7 rounded-t-2xl">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 rounded-b-2xl">
              I can&apos;t log in, what should I do?
            </div>
          </div> */}


          <h2 className="text-2xl font-bold my-4 pt-10">General</h2>

          <div className="space-y-4">
            {faqData.map((item, index) => {
              // <FaqSection key={idx} numbers={idx} faqQus={item.question} faqAns={item.answer} />


              return (<FaqSection
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
              )
            })}
          </div>

          {/* <div className="mb-8">
            <div className="border border-gray-400 p-7 rounded-t-2xl">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 rounded-b-2xl">
              I can&apos;t log in, what should I do?
            </div>
          </div> */}


          <h2 className="text-2xl font-bold my-4 pt-10">Terms</h2>

          <div className="space-y-4">
            {faqData.map((item, index) => {


              return (<FaqSection
                key={index}
                question={item.question}
                answer={item.answer}
                isOpen={openIndex === index}
                onClick={() => handleToggle(index)}
              />
              )
            })}
          </div>

          {/* <div className="mb-8">
            <div className="border border-gray-400 p-7 rounded-t-2xl">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 ">
              I can&apos;t log in, what should I do?
            </div>
            <div className="border border-gray-400 p-7 rounded-b-2xl">
              I can&apos;t log in, what should I do?
            </div>
          </div> */}
        </div>
      </div>

      {/* <Footer /> */}
    </>
  );
}
