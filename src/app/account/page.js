import Footer from "../Components/supportFooter";
import SupportHeader from "../Components/supportHeader";
import FAQ from "../Components/FaqSection";
import Link from "next/link";

export default function Account() {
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
    <>
      <SupportHeader />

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
          
          <div className="">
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
          </div>

          <div className="py-5 font-bold text-md flex justify-end">
            <Link href="#" >See all 14 articles <span className="text-red-500 text-xl font-bold"> →</span></Link>
          </div>

          <h2 className="text-2xl font-bold mb-4">Phone & Email Verification</h2>
          
          <div className="mb-8">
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
          </div>


          <h2 className="text-2xl font-bold mb-4">Points</h2>
          
          <div className="mb-8">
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
          </div>


          <h2 className="text-2xl font-bold mb-4">General</h2>
          
          <div className="mb-8">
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
          </div>


          <h2 className="text-2xl font-bold mb-4">Terms</h2>
          
          <div className="mb-8">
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
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}
