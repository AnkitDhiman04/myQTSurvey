"use client";

import { useState } from "react";
import SortDropdown from "@/Components/commonComponents/SortDropdown";
import ServeyImgCard from "@/Components/commonComponents/serveyimgcard";
import PriceCard from "@/Components/commonComponents/pricecard";

export default function Servey() {
  const [selected, setSelected] = useState("Featured");
  const [open, setOpen] = useState(false);

  const PriceCardData = [
    { "Time": 17, Price: 2.06, Points: "2055", Ratings: 15 },
    { "Time": 20, Price: 2.95, Points: "2947", Ratings: 25 },
    { "Time": 10, Price: 1.54, Points: "1536", Ratings: 13 },
    { "Time": 16, Price: 1.45, Points: "1449", Ratings: 29 },
    { "Time": 19, Price: 1.44, Points: "1438", Ratings: 11 },
    { "Time": 15, Price: 2.6, Points: "2600", Ratings: 0 },
    { "Time": 19, Price: 2.36, Points: "2364", Ratings: 22 },
    { "Time": 13, Price: 2.26, Points: "2260", Ratings: 26 },
    { "Time": 18, Price: 2.94, Points: "2942", Ratings: 24 },
    { "Time": 15, Price: 1.58, Points: "1578", Ratings: 27 },
    { "Time": 20, Price: 2.93, Points: "2930", Ratings: 0 },
    { "Time": 13, Price: 1.28, Points: "1284", Ratings: 30 },
    { "Time": 17, Price: 2.23, Points: "2232", Ratings: 26 },
    { "Time": 20, Price: 1.67, Points: "1666", Ratings: 14 },
    { "Time": 16, Price: 2.89, Points: "2888", Ratings: 14 },
    { "Time": 20, Price: 2.91, Points: "2910", Ratings: 0 },
    { "Time": 11, Price: 1.14, Points: "1135", Ratings: 24 },
    { "Time": 19, Price: 2.25, Points: "2248", Ratings: 28 },
    { "Time": 20, Price: 0.91, Points: "911", Ratings: 23 },
  ];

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

  return (
    <section className={` pt-30 pb-10 md:px-5`}>
      <div className="w-full max-w-[67rem] mx-auto p-5 md:p-0">
        {/* first section */}
        <div className="pro_tip_section flex flex-col gap-7">
          <div className="pro_tip_section flex gap-2 items-center">
            <h1 className="text-[28px] md:text-4xl font-semibold">
              Hot Surveys
            </h1>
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
              <h2
                className="text-base font-semibold"
                style={{ color: "rgb(27, 131, 255)" }}
              >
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
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(234, 235, 237)" }}
          >
            <img
              src="/images/leftArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
          </button>
          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(234, 235, 237)" }}
          >
            <img
              src="/images/rightArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
          </button>
        </div>

        {/* third section right and left button */}
        <div className="pro_tip_section flex flex-col gap-7 pb-5">
          <div className="flex gap-3 flex-wrap justify-center md:justify-start">
            {PriceCardData.map((item, index) => (
              <PriceCard key={index} time={item.Time} price={item.Price} pvalue={item.Points.length==4?`${item.Points.charAt(0)},${item.Points.slice(1,)}`:item.Points} rating={item.Ratings}/>
            ))}
          </div>
        </div>

        {/* fourth section right and left button */}
        <div className="flex justify-end gap-3 items-center">
          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(234, 235, 237)" }}
          >
            <img
              src="/images/leftArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
          </button>
          <button
            className="w-[44px] h-[44px] rounded-full flex justify-center items-center disabled"
            style={{ backgroundColor: "rgb(234, 235, 237)" }}
          >
            <img
              src="/images/rightArrow.svg"
              className="w-[20] h-[20]"
              style={{ color: "rgb(188, 195, 200)" }}
            />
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
            <ServeyImgCard logoImg={"/images/cpx-research.webp"} tittle={"Earn"} />
            <ServeyImgCard logoImg={"/images/theorm.webp"} tittle={"Earn"} />
            <ServeyImgCard logoImg={"/images/bitlab.webp"} tittle={"Earn"} />
            <ServeyImgCard logoImg={"/images/prive_servey.webp"} tittle={"Earn"} />
            <ServeyImgCard logoImg={"/images/yourserveys.webp"} tittle={"Earn"} />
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
