"use client";

// import { useState } from "react";
import FAQ from "../../Components/commonComponents/FaqSection";
import RewardCard from "../../Components/homeSection/RewardSection/RewardCard";
import Image from "next/image";

export default function Leaderboard() {
  const leaderboardData = [
    { rank: 1, user: "Blandine K.", earnings: 37408, prize: 25000 },
    { rank: 2, user: "Chris T.", earnings: 37022, prize: 15000 },
    { rank: 3, user: "Johnaesha B.", earnings: 34221, prize: 10000 },
    { rank: 4, user: "Michael H.", earnings: 30290, prize: 9000 },
    { rank: 5, user: "Kylee W.", earnings: 26078, prize: 8000 },
    { rank: 6, user: "Ryan L.", earnings: 24567, prize: 7000 },
    { rank: 7, user: "Emma M.", earnings: 22156, prize: 6000 },
    { rank: 8, user: "Sophia W.", earnings: 21034, prize: 5000 },
    { rank: 9, user: "Michael P.", earnings: 19556, prize: 4000 },
    { rank: 10, user: "Samuel J.", earnings: 18034, prize: 3000 },
    { rank: 11, user: "Lori B.", earnings: 16788, prize: 2500 },
    { rank: 12, user: "Jason H.", earnings: 15678, prize: 2000 },
    { rank: 13, user: "Carlos R.", earnings: 14423, prize: 1500 },
    { rank: 14, user: "Paulina F.", earnings: 13299, prize: 1200 },
    { rank: 15, user: "Olivia G.", earnings: 12345, prize: 1000 },
    { rank: 16, user: "John D.", earnings: 11522, prize: 800 },
    { rank: 17, user: "Benita M.", earnings: 10234, prize: 600 },
    { rank: 18, user: "Zachary J.", earnings: 9700, prize: 500 },
    { rank: 19, user: "Rebecca A.", earnings: 9100, prize: 400 },
    { rank: 20, user: "George K.", earnings: 8600, prize: 300 },
  ];

  return (
    <section className={`pb-20 pt-30 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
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
              QTSurvey offers hundreds of rewards—including Visa, PayPal, ACH,
              and Venmo—so you can choose the option that’s right for you. Once
              you reach 3,000 points (equivalent to $3.66), you can redeem
              instantly and start enjoying your earnings right away!
            </p>
          </div>
        </div>

        {/* second section */}
        <div className="pro_tip_section flex flex-col gap-7 pt-8 pb-2">
          <div className="pro_tip_section mt-5 flex gap-5 items-center flex-col md:flex-row justify-center md:justify-between">
            <h1 className="text-[28px] md:text-3xl font-semibold flex gap-3 items-center">
              Weekly Leaderboard{" "}
              <span>
                <Image
                  src="/images/Qmark.svg"
                  alt="Question mark icon"
                  width={28}
                  height={28}
                />
              </span>
            </h1>

            <div
              className="flex gap-2 items-center px-[12px] py-[8px] rounded-[16px] border border-[var(--border-color-red)] bg-[var(--background)] .customShadow"
              style={{ borderColor: "#bb2997" }}
            >
              <div
                className="text-base font-bold"
                style={{
                  background:
                    "linear-gradient(90deg, rgb(187, 41, 151) 0%, rgb(255, 56, 92) 50%, rgb(243, 145, 34) 100%) text",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Weekly Prize Pool
              </div>
              <div className="flex gap-1 items-center text-xl font-bold">
                <span>231,060</span>
                <Image
                  src="/images/redserveylog.svg"
                  alt="Red Survey Logo"
                  width={15}
                  height={15}
                />
              </div>
            </div>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            <div className="w-full max-w-[1400px] my-[10px]">
              <table className="w-full table-auto border-separate border-spacing-0">
                <thead className="table-head ">
                  <tr className="">
                    <th className="w-[15%] text-start text-xs text-gray-500 px-[24px] pb-[12px]">
                      Rank
                    </th>
                    <th className="w-[44%] md:w-[28%] text-start text-xs text-gray-500 pb-[12px]">
                      User
                    </th>
                    <th className="w-[28%] md:w-[44%] text-start text-xs text-gray-500 pb-[12px]">
                      Earnings
                    </th>
                    <th className="w-[13%] text-start text-xs text-gray-500 pb-[12px] flex items-center">
                      Prize
                    </th>
                  </tr>
                </thead>
                <tbody className="">
                  {leaderboardData.map((item, index) => {
                    const isLast = index === leaderboardData.length - 1;
                    return (
                      <tr
                        key={index}
                        className={`${
                          index === 0
                            ? "bg-top-yellow"
                            : index === 1
                            ? "bg-top-gray"
                            : index === 2
                            ? "bg-top-red"
                            : ""
                        } `}
                      >
                        <td
                          className={`p-[18px] border-l border-t border-gray-300 ${
                            index == 0 ? "rounded-tl-2xl" : "rounded-0"
                          } ${isLast ? "rounded-bl-2xl border-b" : ""}`}
                        >
                          <div className=" flex items-center justify-center w-[24px] h-[24px]">
                            {item.rank}
                          </div>
                        </td>
                        <td
                          className={`border-t border-gray-300 ${
                            isLast ? " border-b" : ""
                          }`}
                        >
                          <button className="flex flex-row gap-2">
                            <Image
                              src="/images/us.svg"
                              alt="User Image"
                              width={20}
                              height={20}
                              className="rounded-md"
                            />
                            <div className="flex flex-row gap-1">
                              <div>{item.user}</div>
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="20"
                                fill="none"
                                viewBox="0 0 20 20"
                              >
                                <path
                                  fill="#EC2A4D"
                                  d="M17.5 8.125a.625.625 0 1 1-1.25 0v-3.49l-5.182 5.182a.625.625 0 0 1-.884-.884l5.182-5.183h-3.491a.625.625 0 1 1 0-1.25h5a.625.625 0 0 1 .625.625zM14.375 10a.624.624 0 0 0-.625.625v5.625h-10v-10h5.625a.625.625 0 0 0 0-1.25H3.75A1.25 1.25 0 0 0 2.5 6.25v10a1.25 1.25 0 0 0 1.25 1.25h10A1.25 1.25 0 0 0 15 16.25v-5.625a.624.624 0 0 0-.625-.625"
                                ></path>
                              </svg>
                            </div>
                          </button>
                        </td>
                        <td
                          className={`border-t border-gray-300 ${
                            isLast ? " border-b" : ""
                          }`}
                        >
                          <div className="flex gap-1 items-center">
                            <div className="font-bold">{item.earnings}</div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="16"
                              fill="none"
                              viewBox="0 0 16 16"
                              className=" text-gray-500"
                            >
                              <path
                                fill="currentColor"
                                d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                              ></path>
                            </svg>
                          </div>
                        </td>
                        <td
                          className={`border-r border-t  border-gray-300 ${
                            index == 0 ? "rounded-tr-2xl border-b" : "rounded-0"
                          } ${isLast ? "rounded-br-2xl border-b" : ""}`}
                        >
                          <div className="flex gap-1 items-center font-bold">
                            <div>{item.prize}</div>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              height="16"
                              fill="none"
                              viewBox="0 0 16 16"
                              className=" text-yellow-500"
                            >
                              <path
                                fill="currentColor"
                                d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                              ></path>
                            </svg>
                          </div>
                          <div className="text-[10px] mt-[-5px]">($25.00)</div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* third section right and left button */}
        <div className="pro_tip_section flex flex-col gap-7 mt-10">
          <div className="border border-gray-200 p-5 rounded-2xl flex flex-col gap-3">
            <div className="flex gap-2 items-center">
              <h2 className="text-base font-semibold">
                Climb to the Top & Win $25
              </h2>
            </div>
            <p className="text-sm">
              Every Sunday, the top 100 survey participants on QTSurvey split a
              massive prize pool of 231,600 points, which continues to grow
              along with our community. First place grabs 25,000 points (worth
              $25), second place earns 15,000 point s, third place secures
              10,000 points, and even the 100th spot walks away with 1,000
              points ! Once the leaderboard resets each week , everyone has a
              fresh chance to compete for these rewards. Whether you’re aiming
              for the number-one spot or just hoping to break into the top 100,
              your consistent survey participation can lead to big payouts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
