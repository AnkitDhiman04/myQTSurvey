"use client"

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const WalletPage = () => {
  const [copied, setCopied] = useState(false);

  const userPoints = 320;

  const minWithdrawPoints = 500;

  const transactions = [
    {
      date: "2025-06-16",
      description: "Completed Survey #123",
      points: 50,
      status: "success",
    },
    {
      date: "2025-06-15",
      description: "Withdrawal Request",
      points: -500,
      status: "pending",
    },
    {
      date: "2025-06-14",
      description: "Referral Bonus",
      points: 50,
      status: "success",
    },
  ];

  const number = "39375231";

  const handleCopy = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard
        .writeText(number)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch((err) => {
          console.error("Clipboard API failed, using fallback", err);
          fallbackCopy(number);
        });
    } else {
      fallbackCopy(number);
    }
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)]">
      <div className="w-full max-w-[68rem] mx-auto pt-25 pb-10 px-5 flex flex-col gap-8 md:gap-15">

        {/* user id section */}
        <div className="flex flex-col">
          <p className="text-xs text-gray-700">Your User ID</p>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-bold">{number}</h2>
            <button className="cursor-pointer" onClick={handleCopy}>
              <Image
                src="/images/copy-icon.webp"
                width={20}
                height={20}
                alt="Copy Icon"
              />
            </button>
            {copied && <span className="text-red-500 text-sm">Copied!</span>}
          </div>
        </div>

        {/* wallet info section */}
        <div className="flex flex-col gap-8 md:gap-15">
          {/* Wallet Summary */}
          <div className="">
            <h2 className="text-2xl font-semibold mb-2">💼 Your Wallet</h2>
            <p className="text-lg">Available Points: <span className="font-bold text-green-600">{userPoints}</span></p>
            <p className="text-sm text-gray-500">Minimum Required for Withdrawal: {minWithdrawPoints} points</p>
            {userPoints >= minWithdrawPoints ? (
              <p className="text-green-600 mt-2">🎉 You are eligible for withdrawal.</p>
            ) : (
              <p className="text-red-500 mt-2">🔒 Earn {minWithdrawPoints - userPoints} more points to withdraw.</p>
            )}
            <button
              className={`mt-4 px-4 py-2 rounded-xl text-white font-semibold ${userPoints >= minWithdrawPoints ? "bg-[#293072] hover:bg-[#293072]" : "bg-gray-400 cursor-not-allowed"}`}
              disabled={userPoints < minWithdrawPoints}
            >
              Withdrawal
            </button>
          </div>

          {/* Earnings Summary */}
          <div className="">
            <h2 className="text-2xl font-semibold mb-4">📊 Earnings Summary</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-lg">
              <div>Total Earned: <span className="font-bold">1200 pts</span></div>
              <div>Withdrawn: <span className="font-bold">500 pts</span></div>
              <div>Pending: <span className="font-bold">100 pts</span></div>
              <div>Referral Bonus: <span className="font-bold">50 pts</span></div>
            </div>
          </div>

          {/* Transaction History */}
          <div className="">
            <h2 className="text-2xl font-semibold mb-4">📜 Transaction History</h2>
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Date</th>
                  <th>Description</th>
                  <th>Points</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((t, i) => (
                  <tr key={i} className="border-b hover:bg-gray-50">
                    <td className="py-2">{t.date}</td>
                    <td>{t.description}</td>
                    <td className={`${t.points > 0 ? "text-green-600" : "text-red-500"}`}>{t.points > 0 ? `+${t.points}` : t.points}</td>
                    <td>
                      {t.status === "success" ? (
                        <span className="text-green-600">✅</span>
                      ) : (
                        <span className="text-yellow-500">⏳ Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* How to Earn More */}
          <div className="">
            <h2 className="text-2xl font-semibold mb-4">🎯 How to Earn More Points</h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>✔ Daily Check-in – 10 pts</li>
              <li>✔ Survey #145 – 30 pts</li>
              <li>✔ Refer a Friend – 50 pts</li>
            </ul>
          </div>
        </div>

        {/* last section */}
        <div className="flex flex-col md:flex-row justify-between">
          <p className="text-md text-gray-700 mb-3 max-w-[500px]">
            PayPal - Ensure the name matches your account name to prevent
            reward delays and potential suspension.
          </p>
          <Link
            href="#"
            className="bg-blue-500 min-w-[200px] flex justify-center items-center px-5 py-2 gap-3 rounded-4xl"
          >
            <Image
              src="/images/paypalWhiteIcon.webp"
              alt="Copy Icon"
              width={10}
              height={10}
              className="w-5 h-5"
            />
            <span className="font-bold text-xs text-white">
              Connect with Paypal
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default WalletPage;