"use client"

import React, { useEffect } from "react";
import { useRouter } from 'next/navigation';
import { useSelector } from "react-redux";
import Image from "next/image";


const achieData = [
  {
    fiveSerimage: "./images/5Serveys.svg",
    serName: "Complete 5 Surveys",
    serNamebtn: "IN PROGRESS",
    serProgress: "0 of 5",
  },
  {
    fiveSerimage: "./images/5Serveys.svg",
    serName: "Complete 5 Surveys",
    serNamebtn: "IN PROGRESS",
    serProgress: "0 of 5",
  },
  {
    fiveSerimage: "./images/5Serveys.svg",
    serName: "Complete 5 Surveys",
    serNamebtn: "IN PROGRESS",
    serProgress: "0 of 5",
  },
  {
    fiveSerimage: "./images/5Serveys.svg",
    serName: "Complete 5 Surveys",
    serNamebtn: "IN PROGRESS",
    serProgress: "0 of 5",
  },
];

const Achievements = () => {
  
const router = useRouter();

  const { user } = useSelector((state) => state.user);

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [router,user]);

  return (
    <div className="w-full max-w-[640px] mx-auto pt-25 pb-10 md:px-0 px-3">
      <div className="mb-15">
        <h1 className="text-[32px] font-bold mb-7">Achievements</h1>

        <h2 className="text-2xl font-bold mb-2">Survey Pro</h2>
        <p className="text-sm mb-2 text-gray-500">
          Unlock the first achievement to see all achievement levels. Each
          survey completion must be at least 100 points to qualify for
          achievements.
        </p>

        <div className="flex flex-col gap-2">
            {achieData.map((item, index) => (
              <div
                key={index}
                className={`flex hover:bg-gray-100 p-4 rounded-xl gap-5 ${index!==0?"blur-xs mix-blend-luminosity":""}`}
              >
                <div className="flex">
                  <Image
                    src={item.fiveSerimage}
                    alt="Logo"
                    width={32}
                    height={32}
                    className="rounded-lg w-[80px]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-bold">
                      Complete 5 Surveys
                    </span>
                    <div
                      className="p-1 text-[8px] font-bold border rounded-md"
                      style={{
                        borderColor: "rgb(27, 131, 255)",
                        color: "rgb(27, 131, 255)",
                      }}
                    >
                      <span>IN PROGRESS</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-10">
                    <div className="md:w-100 w-30 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="h-full bg-pink-500 w-0"></div>
                    </div>
                    <span className="text-sm text-gray-700">0 of 5</span>
                  </div>

                  <button className="flex w-[80px] items-center gap-1 px-3 py-1.5 rounded-md bg-gray-200 text-gray-500">
                    <span className="font-semibold text-sm">+250</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      height="16"
                      fill="none"
                      viewBox="0 0 16 16"
                      className="w-4 h-4"
                    >
                      <path
                        fill="#6a7282"
                        d="M8 16A8.001 8.001 0 0 1 8 0a8 8 0 0 1 8 7.999 8 8 0 0 1-8 7.999zm.017-14.882a6.87 6.87 0 0 0-6.738 8.207c.004.026.021.122.057.264.012.047.021.093.035.14h.005c.234.765.97 2.39 3.076 2.39 1.572 0 2.422-1.326 2.688-2.293l1.427-5.177h-.781l-.17.338c-.2-.302-.54-.46-.983-.46-.921 0-1.797.762-2.107 1.88L4.21 7.553c-.3 1.09.159 1.842 1.08 1.842.32 0 .63-.094.908-.254l-.188.685c-.146.533-.634 1.216-1.574 1.216-1.736 0-2.029-1.8-2.029-1.8h-.005A5.75 5.75 0 1 1 6.31 13.48a.562.562 0 1 0-.307 1.077c.636.193 1.312.299 2.012.299a6.867 6.867 0 0 0 6.87-6.87 6.867 6.867 0 0 0-6.867-6.87zm1.819 4.444h-.772l-1.838 6.672h1.081l.524-1.899c.169.206.436.33.755.33.96 0 1.802-.741 2.13-1.936l.365-1.324c.329-1.192-.102-1.944-1.062-1.944-.424 0-.917.254-1.245.565l.062-.46zm.752 3.167c-.167.6-.469.883-.883.883s-.588-.318-.434-.883l.365-1.324c.164-.591.51-.893.924-.893s.559.292.392.893zm-5.26-1.178.317-1.147c.15-.546.448-.809.872-.809.423 0 .585.263.44.79l-.321 1.166c-.146.527-.453.79-.876.79-.424 0-.577-.263-.431-.79"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
        
        </div>
      </div>
    </div>
  );
};

export default Achievements;
