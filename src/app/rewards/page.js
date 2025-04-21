"use client";

import { useState, useEffect } from "react";
import FAQ from "../../Components/commonComponents/FaqSection";
import RewardCard from "../../Components/homeSection/RewardSection/RewardCard";
import FilterModal from "@/Components/homeSection/RewardSection/FilterModal";

const rewards = [
  { id: "1", name: "PayPal", img: "/images/paypal.jpg", range: "$3 – $200" },
  {
    id: "2",
    name: "Amazon Pay India",
    img: "/images/amazon.jpg",
    range: "₹400 – ₹10,000",
  },
  { id: "3", name: "Flipkart", img: "/images/flipkart.jpg", range: "₹400 – ₹10,000" },
  {
    id: "4",
    name: "Amazon Shopping Voucher",
    img: "/images/amazon-voucher.jpg",
    range: "₹400 – ₹10,000",
  },
  { id: "5", name: "Myntra", img: "/images/myntra.webp", range: "₹400 – ₹10,000" },
  {
    id: "6",
    name: "Google Play IN",
    img: "/images/playStore.webp",
    range: "₹400 – ₹5,000",
  },
  { id: "7", name: "Zepto", img: "/images/zepto.webp", range: "₹400 – ₹10,000" },
  {
    id: "8",
    name: "BookMyShow",
    img: "/images/bookmyshow.webp",
    range: "₹300 – ₹1,000",
  },
  { id: "9", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "10", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "11", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "12", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "13", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "14", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "15", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "16", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "17", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "18", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "19", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
  { id: "20", name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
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
  const itemsPerPage = 9;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentRewards = filteredRewards.slice(indexOfFirstItem, indexOfLastItem);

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


  // useEffect(() => {
  //   const trimmed = searchValue.trim().toLowerCase();

  //   if (!rewards || rewards.length === 0) return;

  //   let updated = rewards;

  //   // Search filter
  //   if (trimmed) {
  //     updated = updated.filter((item) =>
  //       item.name.toLowerCase().includes(trimmed)
  //     );
  //   }


  // const min = Number(priceRange.min) || 0;
  // const max = Number(priceRange.max) || 1000;


  //   // Price range filter
  //   if (min !== 0 || max !== 1000) {
  //     updated = updated.filter((item) => {
  //       const itemRange = Number(item.range); // convert to number for safety
  //       return itemRange >= min && itemRange <= max;
  //     });
  //   }

  //   console.log(updated);


  //   setFilteredRewards(updated);
  //   setCurrentPage(1); 
  // }, [searchValue, priceRange,rewards]);


  const handleApplyFilters = (min, max) => {
    setPriceRange({ min, max });
    // console.log("Filter Applied: ", min, max);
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


  const user = true;

  return (
    <section className={`pt-30 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        {showModal && <FilterModal onClose={() => setShowModal(false)} />}

        {/* redeem auth section */}
        {user ? (
          <div className="rounded-2xl bg-gray-100 border border-gray-200 flex flex-col md:flex-row gap-2 text-black mb-[32px] p-[20px]">
            <div className="text-sm md:text-base w-[100%] xl:w-[40%] font-semibold flex flex-wrap items-center gap-1">
              You need <span>2,250</span>{" "}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                height="16"
                fill="none"
                viewBox="0 0 16 16"
                width="20"
                className="inline"
              >
                <path
                  fill="#EC2A4D"
                  d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                ></path>
              </svg>{" "}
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
              <img src="/images/proTip.svg" className="w-4 h-4" />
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
                <form
                  onSubmit={handleSubmit}
                  className="flex items-center "
                >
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

              <button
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
              </button>
              <FilterModal show={showModal} onClose={() => setShowModal(false)} onApply={handleApplyFilters} />
            </div>
          </div>
          <div className="w-full p-[3px] sm:block md:hidden bg-gray-100 flex items-center rounded-xl border border-gray-200">
            <form
              onSubmit={handleSubmit}
              className="flex items-center"
            >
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
            style={{ backgroundColor: currentPage === 1 ? "rgb(234, 235, 237)" : "#f33552" }}
          >
            <img
              src="/images/leftArrow.svg"
              className="w-[20px] h-[20px]"
              style={{ opacity: currentPage === 1 ? 0.4 : 1 }}
            />
          </button>

          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center"
            onClick={handleNext}
            disabled={currentPage === totalPages}
            style={{ backgroundColor: currentPage === totalPages ? "rgb(234, 235, 237)" : "#f33552" }}
          >
            <img
              src="/images/rightArrow.svg"
              className="w-[20px] h-[20px]"
              style={{ opacity: currentPage === totalPages ? 0.4 : 1 }}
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
