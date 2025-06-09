"use client";

import { useEffect, useState } from "react";
import SortDropdown from "@/Components/commonComponents/SortDropdown";
import ServeyImgCard from "@/Components/commonComponents/serveyimgcard";
import PriceCard from "@/Components/commonComponents/pricecard";
import { fetchSurveys } from "@/lib/reducers/cpx/cpx";
import { useDispatch, useSelector } from "react-redux";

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

export default function Servey() {
  const dispatch = useDispatch();
  const [selected, setSelected] = useState("Featured");
  const [open, setOpen] = useState(false);
  const [filteredPriceCard, setFilteredPriceCard] = useState(PriceCardData);

  const { surveys } = useSelector((state) => state.cpx);

  console.log("surveys",surveys);
  

  useEffect(() => {
    dispatch(fetchSurveys());
  }, [dispatch]);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Get current page data
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  //for fiter data
  const currentPriceCard = filteredPriceCard.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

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

  // const user = true;

  return (
    <section className={` pt-30 pb-10 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        {/* first section */}
        { surveys.length !== 0 ? (
          surveys.map((res, i) => (
            <p key={i}>{JSON.stringify(res)}</p>
          ))
        ) : (
          <p>No surveys found.</p>
        )}


        <div className="py-3">
          <h2 className="text-[45px] md:text-[50px] text-[#293072] my-[10px] font-bold">
            India&rsquo;s most popular gift cards
          </h2>
          <p className="">
            At QTSurvey, you&rsquo;ll get rewards and free gift cards across a
            number of top brands to suit all lifestyles. Whether you&rsquo;re
            saving on your weekly shopping, earning a free meal or using rewards
            to pay for a day out, there are so many ways to benefit from being a
            QTSurvey member. Take a look at the survey rewards you can earn.
          </p>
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
          <div className="flex gap-10 flex-wrap justify-center md:justify-start ">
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

        {/* Pagination Controls Repeated */}
        {/* <div className="flex justify-end gap-3 items-center pt-5">
          <PaginationButton
            direction="prev"
            onClick={handlePrev}
            disabled={currentPage === 1}
          />
          <PaginationButton
            direction="next"
            onClick={handleNext}
            disabled={currentPage === totalPages}
          />
        </div> */}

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
          <div className="flex gap-10 flex-wrap justify-center md:justify-start">
            {[
              "/images/cpx-research.webp",
              // "/images/theorm.webp",
              "/images/bitlab.webp",
              // "/images/prive_servey.webp",
              // "/images/yourserveys.webp",
              // "/images/inbrain.webp",
            ].map((logo, idx) => (
              <ServeyImgCard key={idx} logoImg={logo} tittle="Earn" />
            ))}
          </div>
        </div>

        {/* sixth section */}
        <div className="pb-5">
          <h2 className="font-bold text-2xl">
            How to Succeed with QTSurvey Paid Surveys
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
                Keep your QTSurvey account information up to date. Detailed
                demographics and current interests improve your eligibility for
                more paid surveys that fit your lifestyle.
              </p>
            </li>
            <li className="py-4">
              <span className="font-bold">Keep Trying</span> <br />
              <p className="pt-1">
                If you don&rsquo;t qualify for a particular survey, don&rsquo;t
                be discouraged. New paid surveys are added regularly, so staying
                persistent will lead to better results and higher earnings.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

// Reusable PaginationButton component
function PaginationButton({ direction, onClick, disabled }) {
  const isPrev = direction === "prev";
  const iconPath = isPrev
    ? "M16.2426 6.34317L14.8284 4.92896L7.75739 12L14.8285 19.0711L16.2427 17.6569L10.5858 12L16.2426 6.34317Z"
    : "M10.5858 6.34317L12 4.92896L19.0711 12L12 19.0711L10.5858 17.6569L16.2427 12L10.5858 6.34317Z";

  return (
    <button
      className="w-[44px] h-[44px] rounded-full flex justify-center items-center"
      onClick={onClick}
      disabled={disabled}
      style={{
        backgroundColor: disabled ? "rgb(234, 235, 237)" : "#293072",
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
        <path d={iconPath} fill="#fff" />
      </svg>
    </button>
  );
}
