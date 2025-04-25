"use client";

import { useState } from "react";
import SortDropdown from "@/Components/commonComponents/SortDropdown";
import ServeyImgCard from "@/Components/commonComponents/serveyimgcard";
import PriceCard from "@/Components/commonComponents/pricecard";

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


export default function Servey() {
  const [selected, setSelected] = useState("Featured");
  const [open, setOpen] = useState(false);
  const [filteredPriceCard, setFilteredPriceCard] = useState(PriceCardData);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentPriceCard = filteredPriceCard.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

 
  const options = [
    "Featured",
    "Fastest",
    "Highest Paying",
    "Lowest Paying",
    "Ratings",
  ];

  const handleSelect = (option) => {
    setSelected(option);
    setOpen(false);
    onChange?.(option); // Trigger parent callback if provided
  };

  const totalPages = Math.ceil(filteredPriceCard.length / itemsPerPage);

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

  const user=true

  return (
    <section className={` pt-30 pb-10 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        {/* user plan auth section */}
        {user ? (
          <>
            <div className=" flex flex-col gap-[24px] ">
              <h1 className="text-[28px] md:text-[32px] font-semibold">
                Quick Tasks
              </h1>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="rounded-3xl flex flex-col gap-[32px] p-[16px] bg-gray-100">
                  <div className="top flex flex-col gap-3">
                    {/* Checkmark SVG */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      fill="none"
                    >
                      <g
                        stroke="#000"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.75"
                      >
                        <path d="M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5" />
                        <path d="m9 11 3 3L22 4" />
                      </g>
                    </svg>

                    <div className="text-container">
                      <span className="title font-bold text-base md:text-xl text-[#303030]">
                        Confirm your Email
                      </span>
                      <div className="points text-xs md:text-sm text-black flex items-center gap-2">
                        <span>Earn $0.02 / 20</span>
                        {/* Coin SVG */}
                       
                        <img src="/images/QT.svg"/>
                      </div>
                    </div>
                  </div>

                  <button className="rounded-4xl text-sm md:text-base text-white font-semibold bg-[#293072] cursor-pointer py-[7px] px-[20px]">
                    Start
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : (
          ""
        )}

        {/* first section */}
        <div className="pro_tip_section flex flex-col gap-7 ">
          <div className="pro_tip_section mt-[2rem] flex gap-2 items-center">
            <h2 className="text-[28px] md:text-[32px] font-semibold">
              Hot Surveys
            </h2>
            <span>
              <img src="/images/Qmark.svg" className="w-7 h-7" />
            </span>
          </div>
          <div
            className="border border-dashed p-5 rounded-2xl flex flex-col gap-3"
            style={{
              backgroundColor: "rgb(244, 249, 255)",
              borderColor: "rgb(187, 213, 244)",
            }}
          >
            <div className="flex gap-2 items-center">
              <img src="/images/proTip.svg" className="w-4 h-4" />
              <h2 className="text-base font-semibold text-[#5C3BCF]">
                PRO TIP
              </h2>
            </div>
            <p className="text-sm">
              To earn more from GrabPoints paid surveys, stay honest, don’t rush
              your responses, and avoid giving fake information. If you don’t
              qualify for one survey, keep trying—your genuine participation
              pays off!
            </p>
          </div>
        </div>

        {/* section section */}
        <div className="flex justify-end gap-3 items-center">
          <SortDropdown />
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

        {/* third section  */}
        <div className="pro_tip_section flex flex-col gap-7 pb-5">
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            {currentPriceCard.map((item, index) => (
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
        </div>

        {/* fourth section right and left button */}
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

        {/* fifth section */}

        <div className="pro_tip_section flex flex-col gap-7 py-10">
          <div className="pro_tip_section flex gap-2 items-center justify-center md:justify-start">
            <h1 className="text-[28px] md:text-4xl font-semibold">
              Survey Partners
            </h1>
            <span>
              <img src="/images/Qmark.svg" className="w-7 h-7" />
            </span>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            <ServeyImgCard
              logoImg={"/images/cpx-research.webp"}
              tittle={"Earn"}
            />
            <ServeyImgCard logoImg={"/images/theorm.webp"} tittle={"Earn"} />
            <ServeyImgCard logoImg={"/images/bitlab.webp"} tittle={"Earn"} />
            <ServeyImgCard
              logoImg={"/images/prive_servey.webp"}
              tittle={"Earn"}
            />
            <ServeyImgCard
              logoImg={"/images/yourserveys.webp"}
              tittle={"Earn"}
            />
            <ServeyImgCard logoImg={"/images/inbrain.webp"} tittle={"Earn"} />
          </div>
        </div>

        {/* sixth section */}
        <div className="pb-5">
          <h2 className="font-bold text-2xl">
            How to Succeed with GrabPoints Paid Surveys
          </h2>
          <ul className="list-disc ps-4 pt-1">
            <li className="pt-4">
              <span className="font-bold">Take Your Time</span> <br />
              <p className="pt-1">
                Read each survey question carefully and answer thoughtfully.
                Rushing through paid surveys can lead to mistakes and reduce
                your chances of qualifying for new opportunities.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">Stay Honest</span> <br />
              <p className="pt-1">
                Provide truthful answers—market research depends on genuine
                feedback. Inconsistent or misleading responses can result in
                fewer survey invitations over time.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">Be Yourself</span> <br />
              <p className="pt-1">
                Avoid using false personal details. Accurate information helps
                match you with relevant paid surveys while ensuring the data
                collected is reliable.
              </p>
            </li>
            <li className="pt-4">
              <span className="font-bold">Update Your Profile</span> <br />
              <p className="pt-1">
                Keep your GrabPoints account information up to date. Detailed
                demographics and current interests improve your eligibility for
                more paid surveys that fit your lifestyle.
              </p>
            </li>
            <li className="py-4">
              <span className="font-bold">Keep Trying</span> <br />
              <p className="pt-1">
                If you don’t qualify for a particular survey, don’t be
                discouraged. New paid surveys are added regularly, so staying
                persistent will lead to better results and higher earnings.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
