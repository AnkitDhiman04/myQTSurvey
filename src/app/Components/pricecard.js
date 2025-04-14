import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

export default function PriceCard({ time, price, pvalue, rating }) {
  return (
    <>
      <div
        className="min-w-[258px] h-[172.69px] flex gap-1 flex-col border px-4 py-3 rounded-4xl"
        style={{ borderColor: "#eaeaea", backgroundColor: "#f9f9f9" }}
      >
        <div className="pt-1 pb-2  flex gap-1 items-center rounded-2xl bg-white">
          <img src="/timerLogo.svg" className="w-[16px] h-[16px]" />
          <span className="font-bold text-gray-400">{time} min </span>
        </div>
        <h2 className="text-3xl font-bold">INR {price}</h2>
        <div className="pt-0 pb-2 flex gap-1 items-center rounded-2xl bg-white">
          <span className="font-bold">{pvalue}</span>
          <img src="/redserveylog.svg" className="w-[15px] h-[15px]" />
        </div>

        <div>
            {
                rating==0? <p className='text-gray-400'>No Ratings Yet</p>:
        <Stack spacing={1}>
          <Rating name="half-rating" defaultValue={rating} precision={0.5} sx={{
      '& .MuiRating-iconFilled': {
        color: '#EC2A4D',
      },

    }}/>
          
        </Stack>
            }
        </div>
      </div>
    </>
  );
}
