// components/RewardCard.js
import Image from "next/image";
import third from "./RewardSection.module.css";
import Link from "next/link";

export default function RewardCard({ id, img, name, range }) {
  const user = false;

  return (
    <Link
      href={`/rewards/${id}`}
      style={{ borderColor: "rgb(234, 234, 234)", width: "100%" }}
      className="bg-white min-h-[200px] md:xl:min-h-[225px] xl:min-h-[265px] rounded-3xl shadow border hover:shadow-md transition duration-200 w-[230px]"
    >
      <div
        className={`w-full h-[80px] md:h-[80px] xl:h-[145.59px] relative mb-4 ${third.cardImg}`}
      >
        <Image
          src={img}
          alt={name}
          fill
          sizes="(min-width: 1280px) 145.59px, 80px"
          className={`rounded-tl-xl rounded-tr-xl rounded-bl-0 rounded-bl-0 ${third.cardImages} `}
        />
      </div>
      <div className={`p-3 ${third.card_inner_content}`}>
        <div className="">
          {user ? (
            <>
              <div className="h-[8px] bg-gray-200 rounded-2xl w-full progress-bar">
                <div
                  className={`h-[8px] min-w-[10%] w-1 relative rounded-2xl transition-[width] duration-[600ms] ease-in-out`}
                  style={{
                    background:
                      "linear-gradient(90deg, rgb(187, 41, 151) 0%, rgb(255, 56, 92) 50%, rgb(243, 145, 34) 100%)",
                  }}
                ></div>
              </div>
            </>
          ) : (
            ""
          )}
        </div>

        <h3 className="font-medium text-sm">{name}</h3>
        <p className="text-xs text-gray-500">{range}</p>
      </div>
    </Link>
  );
}
