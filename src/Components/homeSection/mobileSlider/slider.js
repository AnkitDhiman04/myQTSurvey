import React from "react";
import styles from "../../../css/styels.module.css";
import Link from "next/link";
import { FaTrophy } from "react-icons/fa";

const Slider = ({ children }) => {
  return (
    <section className="bg-white pt-20 px-5 md:px-1">
      <div className="w-full mx-auto px-4 flex flex-col max-w-[1400px]">
        <div className="flex justify-between">
          <div className="w-full flex gap-2 justify-start flex-row items-center pb-10">
            <span className=" h-2 w-2 rounded-full bg-red-500"></span>
            <h2 className="text-medium font-bold">Live Cashouts</h2>
          </div>
        <div className="min-w-[50%] flex justify-end">
          <Link href="/leaderboard" className={`${styles.linkComp} flex gap-2`}>
            <span>Top 100</span>
            <FaTrophy className="text-yellow-500 text-xl" />
          </Link>
        </div>
        </div>

        <div className="vertical-marquee-wrapper w-full">
          <div className="vertical-marquee-content">{children}</div>
        </div>
      </div>
    </section>
  );
};

export default Slider;
