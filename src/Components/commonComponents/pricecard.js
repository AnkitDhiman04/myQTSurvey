import {CustomStarRating} from "./customRating"

export default function PriceCard({ time, price, pvalue, rating }) {
  const user = false;

  return (
    <>
      {/* <div
        className="min-w-[258px] relative overflow-hidden flex flex-col border px-4 pb-4 pt-2 "
        style={{ borderColor: "#eaeaea", backgroundColor: "#f9f9f9" }}
      >
        <div className={` ${user?"block":"hidden"} absolute inset-0 z-20 flex flex-col justify-center items-center bg-white/90 rounded-[24px]`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="192"
            height="192"
            viewBox="0 0 256 256"
            className="text-black w-[48px] h-[48px]"
          >
            <path fill="none" d="M0 0h256v256H0z" />
            <rect
              width="176"
              height="128"
              x="40"
              y="88"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="12"
              rx="8"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="12"
              d="M92 88V52a36 36 0 0 1 72 0v36"
            />
            <circle cx="128" cy="152" r="10" fill="currentColor" />
          </svg>
        </div>

        <div className="pt-1 pb-2 flex gap-1 items-center rounded-2xl ">
          <img src="/images/timerLogo.svg" className="w-[16px] h-[16px]" />
          <span className="font-semibold text-base text-gray-500">{time} min </span>
        </div>
        <h2 className="text-[22px] font-bold">INR {price}</h2>
        <div className="pt-0 pb-2 flex gap-2 items-center rounded-2xl ">
          <span className="font-bold">{pvalue}</span>
          <img src="/images/QT.svg" />
        </div>

        <div>
          {rating == 0 ? (
            <p className="text-[#293072]">No Ratings Yet</p>
          ) : (
            <Stack spacing={1}>
              <Rating
                name="half-rating"
                defaultValue={rating}
                precision={0.5}
                sx={{
                  "& .MuiRating-iconFilled": {
                    color: "#293072",
                  },
                }}
              />
            </Stack>
          )}
        </div>
      </div> */}
      <div
        className="w-[220px] mb-5 relative overflow-hidden flex flex-col border p-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)]"
        style={{ borderColor: "#eaeaea", backgroundColor: "#f9f9f9" }}
      >
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <div className="absolute top-0 left-0 border-t-[8px] border-l-[8px] border-[#293072] w-22 h-22"></div>
          <div className="absolute bottom-0 right-0 border-b-[8px] border-r-[8px] border-[#293072] w-22 h-22"></div>
        </div>
        
        <div className="flex flex-col items-center gap-2 border border-gray-200 bg-[rgba(255,255,255,0.1)] px-2 pb-4 pt-1 backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.20)]">
          <div
            className={` ${
              user ? "block" : "hidden"
            } absolute inset-0 z-20 flex flex-col justify-center items-center bg-white/90 rounded-2xl`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="192"
              height="192"
              viewBox="0 0 256 256"
              className="text-black w-[48px] h-[48px]"
            >
              <path fill="none" d="M0 0h256v256H0z" />
              <rect
                width="176"
                height="128"
                x="40"
                y="88"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="12"
                rx="8"
              />
              <path
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="12"
                d="M92 88V52a36 36 0 0 1 72 0v36"
              />
              <circle cx="128" cy="152" r="10" fill="currentColor" />
            </svg>
          </div>

          <div className="pt-1 pb-2 flex gap-1 items-center rounded-2xl ">
            <img src="/images/timerLogo.svg" className="w-[16px] h-[16px]" />
            <span className="font-semibold text-base text-gray-500">
              {time} min{" "}
            </span>
          </div>
          <h2 className="text-[28px] font-bold">INR {price}</h2>
          <div className="pt-0 pb-2 flex gap-2 items-center rounded-2xl ">
            <span className="font-bold">{pvalue}</span>
            <img src="/images/QT.svg" />
          </div>

          {/* <div>
            {rating == 0 ? (
              <p className="text-[#293072]">No Ratings Yet</p>
            ) : (
              <Stack spacing={1}>
                <Rating
                  name="half-rating"
                  defaultValue={rating}
                  precision={0.5}
                  sx={{
                    "& .MuiRating-iconFilled": {
                      color: "#293072",
                    },
                  }}
                />
              </Stack>
            )}
          </div> */}

          <div className="flex items-center justify-center gap-1">
          <CustomStarRating average={3.5} />
          <span className="ml-2 text-sm text-gray-600">({rating})</span>

          </div>
        </div>
      </div>
      {/* <div
        className="w-[230px] relative overflow-hidden flex flex-col border px-4 pb-4 pt-2 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] "
        style={{ borderColor: "#eaeaea", backgroundColor: "#f9f9f9" }}
      >
        <div className={` ${user?"block":"hidden"} absolute inset-0 z-20 flex flex-col justify-center items-center bg-white/90 rounded-[24px]`}>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="192"
            height="192"
            viewBox="0 0 256 256"
            className="text-black w-[48px] h-[48px]"
          >
            <path fill="none" d="M0 0h256v256H0z" />
            <rect
              width="176"
              height="128"
              x="40"
              y="88"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="12"
              rx="8"
            />
            <path
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="12"
              d="M92 88V52a36 36 0 0 1 72 0v36"
            />
            <circle cx="128" cy="152" r="10" fill="currentColor" />
          </svg>
        </div>

        <div className="pt-1 pb-2 flex gap-1 items-center rounded-2xl ">
          <img src="/images/timerLogo.svg" className="w-[16px] h-[16px]" />
          <span className="font-semibold text-base text-gray-500">{time} min </span>
        </div>
        <h2 className="text-[22px] font-bold">INR {price}</h2>
        <div className="pt-0 pb-2 flex gap-2 items-center rounded-2xl ">
          <span className="font-bold">{pvalue}</span>
          <img src="/images/QT.svg" />
        </div>

        <div>
          {rating == 0 ? (
            <p className="text-[#293072]">No Ratings Yet</p>
          ) : (
            <Stack spacing={1}>
              <Rating
                name="half-rating"
                defaultValue={rating}
                precision={0.5}
                sx={{
                  "& .MuiRating-iconFilled": {
                    color: "#293072",
                  },
                }}
              />
            </Stack>
          )}
        </div>
      </div> */}
    </>
  );
}
