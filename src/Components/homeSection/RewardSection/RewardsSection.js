// components/RewardsSection.js

import Link from "next/link";
import RewardCard from "./RewardCard.js";
import third from "./RewardSection.module.css";

const rewards = [
  { name: "PayPal", img: "/images/paypal.jpg", range: "$3 – $200" },
  { name: "Amazon Pay India", img: "/images/amazon.jpg", range: "₹400 – ₹10,000" },
  { name: "Flipkart", img: "/images/flipkart.jpg", range: "₹400 – ₹10,000" },
  {
    name: "Amazon Shopping Voucher",
    img: "/images/amazon-voucher.jpg",
    range: "₹400 – ₹10,000",
  },
  { name: "Myntra", img: "/images/myntra.webp", range: "₹400 – ₹10,000" },
  { name: "Google Play IN", img: "/images/playStore.webp", range: "₹400 – ₹5,000" },
  { name: "Zepto", img: "/images/zepto.webp", range: "₹400 – ₹10,000" },
  { name: "BookMyShow", img: "/images/bookmyshow.webp", range: "₹300 – ₹1,000" },
];

export default function RewardsSection() {
  return (
    <section
      className={`container mx-auto flex flex-col items-center text-center px-4 py-10 max-w-7xl ${third.rewardSection}`}
    >
      <h2 className="text-2xl md:text-3xl font-semibold mb-2">
        Got Points? Claim your reward.
      </h2>
      <p className="text-gray-600 mb-8">
        We've partnered with the biggest brands to provide the best rewards you
        can claim.
      </p>

      <div
        style={{ width: "85%" }}
        className="w-full max-w-[1400px] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 my-[40px]"
      >
        {rewards.map((item, idx) => (
          <RewardCard
            key={idx}
            img={item.img}
            name={item.name}
            range={item.range}
          />
        ))}
      </div>

      <Link href="/rewards" className="text-xl font-bold">
        View More Rewards <span className="text-red-500"> →</span>
      </Link>
    </section>
  );
}
