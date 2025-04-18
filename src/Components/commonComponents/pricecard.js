import Rating from "@mui/material/Rating";
import Stack from "@mui/material/Stack";

export default function PriceCard({ time, price, pvalue, rating }) {

  const user=false

  return (
    <>
      <div
        className="min-w-[258px] relative overflow-hidden flex flex-col border px-4 pb-4 pt-2 rounded-4xl"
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

        <div className="pt-1 pb-2 flex gap-1 items-center rounded-2xl bg-white">
          <img src="/images/timerLogo.svg" className="w-[16px] h-[16px]" />
          <span className="font-semibold text-base text-gray-500">{time} min </span>
        </div>
        <h2 className="text-[22px] font-bold">INR {price}</h2>
        <div className="pt-0 pb-2 flex gap-1 items-center rounded-2xl bg-white">
          <span className="font-bold">{pvalue}</span>
          <img src="/images/redserveylog.svg" className="w-[15px] h-[15px]" />
        </div>

        <div>
          {rating == 0 ? (
            <p className="text-gray-400">No Ratings Yet</p>
          ) : (
            <Stack spacing={1}>
              <Rating
                name="half-rating"
                defaultValue={rating}
                precision={0.5}
                sx={{
                  "& .MuiRating-iconFilled": {
                    color: "#EC2A4D",
                  },
                }}
              />
            </Stack>
          )}
        </div>
      </div>
    </>
  );
}
