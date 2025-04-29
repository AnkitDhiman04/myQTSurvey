"use client";

import { useState, useEffect } from "react";
import FAQ from "../../Components/commonComponents/FaqSection";
import RewardCard from "../../Components/homeSection/RewardSection/RewardCard";
import FilterModal from "@/Components/homeSection/RewardSection/FilterModal";
import Link from "next/link";


const rewards = [
  { id: "1", name: "PayPal", img: "/images/paypal.jpg", range: "$3 – $200" },
  {
    id: "2",
    name: "Amazon Pay India",
    img: "/images/amazon.jpg",
    range: "₹400 – ₹10,000",
  },
  {
    id: "3",
    name: "Flipkart",
    img: "/images/flipkart.jpg",
    range: "₹400 – ₹10,000",
  },
  {
    id: "4",
    name: "Amazon Shopping Voucher",
    img: "/images/amazon-voucher.jpg",
    range: "₹400 – ₹10,000",
  },
  {
    id: "5",
    name: "Myntra",
    img: "/images/myntra.webp",
    range: "₹400 – ₹10,000",
  },
  {
    id: "6",
    name: "Google Play IN",
    img: "/images/playStore.webp",
    range: "₹400 – ₹5,000",
  },
  {
    id: "7",
    name: "Zepto",
    img: "/images/zepto.webp",
    range: "₹400 – ₹10,000",
  },
  {
    id: "8",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "9",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "10",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "11",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "12",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "13",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "14",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "15",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "16",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "17",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "18",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "19",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  {
    id: "20",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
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
      "You need at least 1,000 points to redeem a reward. For 1,000 points, you can redeem a $1 Amazon.com gift code, or $1 in PayPal cash.",
  },
  {
    question: "Why do I receive an error message when redeeming a reward?",
    answer:
      "You will not be able to redeem a reward if our security system finds suspicious behavior such as the usage of proxy servers and VPN. If this is the case, kindly submit a ticket.",
  },
  {
    question: "Why have I not received an approved rewards?",
    answer:
      "In cases like this, there's a big chance that the email is in your Junk or Spam folder. Kindly check. If so, mark the email as safe, so this does not occur in the future.",
  },
  {
    question: "Can I cancel my redemption?",
    answer:
      "If your reward has not been delivered yet, you may cancel your redemption. To cancel your reward, please submit a ticket.",
  },
  {
    question: "What was my reward disapproved?",
    answer:
      "You will receive an email from our security team if your account is under review. Kindly check your junk/spam folder as well if the email is not in your inbox. If you are still unable to find the email, please submit a ticket.",
  },
];

export default function RewardPage() {
  const [openIndex, setOpenIndex] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });

  const [searchValue, setSearchValue] = useState("");
  const [filteredRewards, setFilteredRewards] = useState(rewards);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRewards = filteredRewards.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchValue.trim();

    if (trimmed === "") {
      setFilteredRewards(rewards);
    } else {
      const filtered = rewards.filter((item) =>
        item.name.toLowerCase().includes(trimmed.toLowerCase())
      );
      setFilteredRewards(filtered);
    }

    setCurrentPage(1);
  };

  const handleApplyFilters = (min, max) => {
    setPriceRange({ min, max });
  };

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  const totalPages = Math.ceil(filteredRewards.length / itemsPerPage);

  const handleNext = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const user = false;

  return (
    <section className={`pt-30 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        {showModal && <FilterModal onClose={() => setShowModal(false)} />}

        {/* redeem auth section */}
        {user ? (
          <div className="rounded-2xl bg-gray-100 border border-gray-200 flex flex-col md:flex-row gap-2 text-black mb-[32px] p-[20px]">
            <div className="text-sm md:text-base w-[100%] xl:w-[40%] font-semibold flex flex-wrap items-center gap-1">
              You need <span>2,250</span> <img src="/images/QT.svg" />
              to redeem your first reward!
            </div>
            <div className="w-[100%] xl:w-[60%] items-center">
              <div className="flex items-center gap-2 ">
                <div className="flex relative w-full h-[8px] bg-gray-300 rounded-full">
                  <div
                    className="w-[14%] h-[8px] transition-[width] duration-[600ms] ease-in-out rounded-full"
                    style={{
                      background:
                        "linear-gradient(90deg, rgb(187, 41, 151) 0%, rgb(255, 56, 92) 50%, rgb(243, 145, 34) 100%)",
                    }}
                  >
                    <div
                      style={
                        {
                          // left: "100%",
                          // transform: getTransform(totalScore),
                        }
                      }
                      className="absolute top-[-8] text-xs text-white font-bold bg-black py-1 px-2 rounded-md"
                    >
                      750
                    </div>
                  </div>
                </div>

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  height="20"
                  fill="none"
                  viewBox="0 0 20 20"
                  className="h-[20px] w-[20px]"
                >
                  <path
                    fill="#585B60"
                    d="M17.98 4.6a.63.63 0 0 0-.48-.225H4.897l-.475-2.612a.625.625 0 0 0-.615-.513H1.875a.625.625 0 0 0 0 1.25h1.406l1.997 10.96c.059.325.203.629.417.88a2.188 2.188 0 1 0 3.468.66h3.549a2.187 2.187 0 1 0 1.976-1.25H7.123a.625.625 0 0 1-.615-.513l-.248-1.362h9.063a1.875 1.875 0 0 0 1.844-1.54l.95-5.223a.62.62 0 0 0-.137-.513M8.125 15.937a.937.937 0 1 1-1.874 0 .937.937 0 0 1 1.874 0m7.5 0a.937.937 0 1 1-1.875 0 .937.937 0 0 1 1.875 0"
                  />
                </svg>
              </div>
            </div>
          </div>
        ) : (
          ""
        )}

        {/* new section here */}
        <div className="py-10 px-5 text-white bg-[#293072] text-base leading-7 relative">
          <div className="flex flex-col gap-2">
            <div className="flex flex-col gap-2">
              <h2 className="text-[25px] md:text-[45px] text-white mb-[20px] font-bold">
                QTSurvey Survey Rewards
              </h2>
              <p>
                Get rewards for every survey you complete and 10 free QTSurvey
                when you join today!{" "}
              </p>
              <p>
                Discover what QTSurvey has to offer below with our wide range of
                rewards from top e-commerce brands like PayPal, Flipkart and
                high street retailers including Pantaloons, and Shoppers Stop.{" "}
              </p>
              <p>
                Whether You&rsquo;re new to QTSurvey or are an existing member
                of our community, learn how to earn survey rewards and save
                money on your favourite brands!
              </p>
            </div>
            <div className="pt-5">
            <Link
              href="/signup"
              className="py-3 px-10 bg-white text-[#293072] cursor-pointer font-semibold rounded-full "
            >
              Get Rewards
            </Link>
          </div>          
          </div>
          {/* <div className="absolute left-0 bottom-[-99px] w-full border-t-[100px] border-r-[20vw] border-transparent border-solid border-r-[#303F9E] transform -scale-x-100 sm:border-r-[15vw] md:border-r-[10vw] lg:border-r-[70vw]">
</div> */}
        </div>

        {/* first section */}
        <div className="py-3">
          <h2 className="text-[45px] md:text-[50px] font-filsonBold text-[#293072] my-[10px] font-bold">
            India&rsquo;s most popular gift cards
          </h2>
          <p className="">
            At QTSurvey, you&rsquo;ll get rewards and free gift cards across a
            number of top brands to suit all lifestyles. Whether you&rsquo;re
            saving on your weekly shopping, earning a free meal or using rewards
            to pay for a day out, there are so many ways to benefit from being a
            QTSurvey member. Take a look at the survey rewards you can earn.
          </p>
          
        </div>

        {/* second section */}
        <div className="pro_tip_section flex flex-col gap-7 pt-8 pb-2">
          <div className="pro_tip_section flex gap-2 items-center justify-between">
            <div className="flex gap-2 items-center justify-center md:justify-start">
              <h1 className="text-[28px] md:text-[32px] font-semibold">
                Rewards
              </h1>
              <span>
                <img src="/images/Qmark.svg" className="w-7 h-7" />
              </span>
            </div>
            <div className="flex gap-3 items-center justify-center md:justify-start">
              <div className="w-fit p-[3px] bg-gray-100 hidden md:block flex items-center rounded-xl border border-gray-200">
                <form onSubmit={handleSubmit} className="flex items-center ">
                  <input
                    type="text"
                    name="search"
                    placeholder="Search a reward"
                    className="border-0 outline-none bg-transparent px-3 pr-6 rounded-l-md text-xs font-bold"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="bg-gray-100 px-3 py-2 rounded-r-md transition"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fill="#101010"
                        d="M21.53 20.47 16.84 15.78a8.26 8.26 0 1 0-1.06 1.06l4.69 4.69a.75.75 0 0 0 1.06-1.06ZM3.75 10.5a6.75 6.75 0 1 1 6.75 6.75A6.76 6.76 0 0 1 3.75 10.5Z"
                      />
                    </svg>
                  </button>
                </form>
              </div>

              {/* <button
                onClick={() => setShowModal(true)}
                className="filter-btn cursor-pointer p-[8px] bg-gray-100 flex items-center rounded-xl border border-gray-200"
                tabIndex={0}
                style={{ transform: "none" }}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                >
                  <path
                    fill="#101010"
                    d="M12.75 12.75h-9a.75.75 0 1 1 0-1.5h9a.75.75 0 1 1 0 1.5m-6.75 6a.75.75 0 0 0-.75-.75h-1.5a.75.75 0 1 0 0 1.5h1.5a.75.75 0 0 0 .75-.75M9 21v-1.5h11.25a.75.75 0 1 0 0-1.5H9v-1.5a.75.75 0 1 0-1.5 0V21A.75.75 0 1 0 9 21M9 5.25a.75.75 0 0 0-.75-.75h-4.5a.75.75 0 0 0 0 1.5h4.5A.75.75 0 0 0 9 5.25m3 2.25V6h8.25a.75.75 0 1 0 0-1.5H12V3a.75.75 0 1 0-1.5 0v4.5a.75.75 0 1 0 1.5 0m4.5 6.75v-1.5h3.75a.75.75 0 1 0 0-1.5H16.5v-1.5a.75.75 0 1 0-1.5 0v4.5a.75.75 0 1 0 1.5 0"
                  />
                </svg>
              </button> */}

              <FilterModal
                show={showModal}
                onClose={() => setShowModal(false)}
                onApply={handleApplyFilters}
              />
            </div>
          </div>
          <div className="w-full p-[3px] sm:block md:hidden bg-gray-100 flex items-center rounded-xl border border-gray-200">
            <form onSubmit={handleSubmit} className="flex items-center">
              <input
                type="text"
                name="search"
                placeholder="Search a reward"
                className="border-0 outline-none bg-transparent px-3 pr-6 rounded-l-md text-xs font-bold"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
              />
              <button
                type="submit"
                className="bg-gray-100 px-3 py-2 rounded-r-md transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    fill="#101010"
                    d="M21.53 20.47 16.84 15.78a8.26 8.26 0 1 0-1.06 1.06l4.69 4.69a.75.75 0 0 0 1.06-1.06ZM3.75 10.5a6.75 6.75 0 1 1 6.75 6.75A6.76 6.76 0 0 1 3.75 10.5Z"
                  />
                </svg>
              </button>
            </form>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            <div className="w-full max-w-[1400px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-[10px]">
              {currentRewards.map((item, idx) => (
                <RewardCard
                  key={idx}
                  id={item.id}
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
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center"
            onClick={handlePrev}
            disabled={currentPage === 1}
            style={{
              backgroundColor:
                currentPage === 1 ? "rgb(234, 235, 237)" : "#293072",
            }}
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="0"
              viewBox="0 0 24 24"
              className="pagination-icon text-[20px] font-bold"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M16.2426 6.34317L14.8284 4.92896L7.75739 12L14.8285 19.0711L16.2427 17.6569L10.5858 12L16.2426 6.34317Z"
                fill="#fff"
              ></path>
            </svg>{" "}
          </button>

          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center"
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={{
              backgroundColor:
                currentPage === totalPages ? "rgb(234, 235, 237)" : "#293072",
            }}
          >
            <svg
              stroke="currentColor"
              fill="none"
              strokeWidth="0"
              viewBox="0 0 24 24"
              className="pagination-icon text-[20px] font-bold"
              height="1em"
              width="1em"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10.5858 6.34317L12 4.92896L19.0711 12L12 19.0711L10.5858 17.6569L16.2427 12L10.5858 6.34317Z"
                fill="#fff"
              ></path>
            </svg>
          </button>
        </div>

        {/* fourth section */}
        <div className="py-5 ">
          <h2 className="font-bold text-2xl">
            How to Redeem Your QTSurvey Rewards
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
                and Venmo, QTSurvey provides a wide range of reward choices to
                fit your preferences.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">
                Inaccurate or Misleading Information
              </span>{" "}
              <br />
              <p className="pt-1">
                Once you&rsquo;ve accumulated enough points, redeem them right
                away—rewards are delivered quickly, so there&rsquo;s no long
                waiting period to access your earnings.
              </p>
            </li>
            <p className="py-3">
              Whether you prefer cash or gift cards, pick the reward that best
              suits your lifestyle. With multiple payout methods available,
              you&rsquo;re in control of how you enjoy your QTSurvey earnings.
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
    </section>
  );
}
