// components/RewardsSection.js

import Link from "next/link";
import RewardCard from "./RewardCard.js";
import third from "./RewardSection.module.css";
import PriceCard from "@/Components/commonComponents/pricecard.js";

const PriceCardData = [
  { Time: 17, Price: 2.06, Points: "2055", Ratings: 15 },
  { Time: 20, Price: 2.95, Points: "2947", Ratings: 25 },
  { Time: 10, Price: 1.54, Points: "1536", Ratings: 13 },
  { Time: 16, Price: 1.45, Points: "1449", Ratings: 29 },
  { Time: 19, Price: 1.44, Points: "1438", Ratings: 11 },
  { Time: 15, Price: 2.6, Points: "2600", Ratings: 0 },
  { Time: 19, Price: 2.36, Points: "2364", Ratings: 22 },
  { Time: 13, Price: 2.26, Points: "2260", Ratings: 26 },
  { Time: 18, Price: 2.94, Points: "2942", Ratings: 24 },
  { Time: 15, Price: 1.58, Points: "1578", Ratings: 27 },
  { Time: 20, Price: 2.93, Points: "2930", Ratings: 0 },
  { Time: 13, Price: 1.28, Points: "1284", Ratings: 30 },
  { Time: 17, Price: 2.23, Points: "2232", Ratings: 26 },
  { Time: 20, Price: 1.67, Points: "1666", Ratings: 14 },
  { Time: 16, Price: 2.89, Points: "2888", Ratings: 14 },
  { Time: 20, Price: 2.91, Points: "2910", Ratings: 0 },
  { Time: 11, Price: 1.14, Points: "1135", Ratings: 24 },
  { Time: 19, Price: 2.25, Points: "2248", Ratings: 28 },
  { Time: 20, Price: 0.91, Points: "911", Ratings: 23 },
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
        className="w-full max-w-[1400px] grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-4 my-[40px]"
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
