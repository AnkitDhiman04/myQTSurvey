// components/RewardsSection.js

import Link from "next/link";
import third from "./RewardSection.module.css";
import PriceCard from "@/Components/commonComponents/pricecard.js";

const PriceCardData = [
  { Time: 17, Points: "2055", Price: 205.5, Ratings: 15 },
  { Time: 20, Points: "2947", Price: 294.7, Ratings: 25 },
  { Time: 10, Points: "1536", Price: 153.6, Ratings: 13 },
  { Time: 16, Points: "1449", Price: 144.9, Ratings: 29 },
  { Time: 19, Points: "1438", Price: 143.8, Ratings: 11 },
  { Time: 15, Points: "2600", Price: 260.0, Ratings: 0 },
  { Time: 19, Points: "2364", Price: 236.4, Ratings: 22 },
  { Time: 13, Points: "2260", Price: 226.0, Ratings: 26 },
  { Time: 18, Points: "2942", Price: 294.2, Ratings: 24 },
  { Time: 15, Points: "1578", Price: 157.8, Ratings: 27 },
  { Time: 20, Points: "2930", Price: 293.0, Ratings: 0 },
  { Time: 13, Points: "1284", Price: 128.4, Ratings: 30 },
  { Time: 17, Points: "2232", Price: 223.2, Ratings: 26 },
  { Time: 20, Points: "1666", Price: 166.6, Ratings: 14 },
  { Time: 16, Points: "2888", Price: 288.8, Ratings: 14 },
  { Time: 20, Points: "2910", Price: 291.0, Ratings: 0 },
  { Time: 11, Points: "1135", Price: 113.5, Ratings: 24 },
  { Time: 19, Points: "2248", Price: 224.8, Ratings: 28 },
  { Time: 20, Points: "911", Price: 91.1, Ratings: 23 },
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
        We&rsquo;ve partnered with the biggest brands to provide the best rewards you
        can claim.
      </p>

      <div
        style={{ width: "85%" }}
        className="w-full max-w-[1400px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-5 my-[40px]"
      >
        {/* {rewards.map((item, idx) => (
          <RewardCard
            key={idx}
            img={item.img}
            name={item.name}
            range={item.range}
          />
        ))} */}
        {PriceCardData.map((item, index) => (
            <PriceCard
              key={index}
              time={item.Time}
              price={item.Price}
              pvalue={
                item.Points.length == 4
                  ? `${item.Points.charAt(0)},${item.Points.slice(1)}`
                  : item.Points
              }
              rating={item.Ratings}
            />
          ))}
      </div>

     

      <Link href="/offers/complete_serveys" className="text-xl font-bold">
        View More Rewards <span className="text-[#5c3bcf]"> →</span>
      </Link>
    </section>
  );
}
