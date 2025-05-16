"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";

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

export default function RewardDetails() {
  const { id } = useParams();
  const [reward, setReward] = useState(null);

  useEffect(() => {
    const found = rewards.find((r) => r.id === id);
    setReward(found);
  }, [id]);

  if (!reward) return <div>Loading or not found...</div>;

  return (
    <>
      <section className={`pt-18`}>
        <div className="">
          <div className="">
            <div className="py-[32px] gap-4 p-4 bg-[#293072]">
              <div className="w-full max-w-[1080px] mx-auto">
                <div className="inline-flex items-center gap-[24px]">
                  <div className="w-full h-auto max-w-[232px] rounded-xl">
                    <Image
                      src={reward.img}
                      alt="PayPal International"
                      width={400}
                      height={300}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="">
                    <h1 className="text-[32px] text-white font-semibold">
                      {reward.name}
                    </h1>
                    <h4 className="text-[16px] text-white">{reward.name}</h4>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-full max-w-[1080px] mx-auto py-[2rem]">
              <div className="py-6">
                <h2 className="text-[28px] md:text-[32px] font-bold text-black">
                  <span>Redeem Amazon Pay India</span>
                </h2>
              </div>
              <div></div>
              <div className="mt-6">
                <div className="text-center">
                  <Link
                    href="/rewards"
                    className="inline-flex items-center text-black font-medium transition"
                  >
                    <span className="mr-2 text-[18px] md:text-[24px]">
                      Return to Rewards
                    </span>
                    <svg
                      stroke="currentColor"
                      fill="none"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      className="w-5 h-5 text-[#293072]"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
