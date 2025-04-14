
import Marquee from "react-fast-marquee";

// const fakeCashouts = [
//   {
//     user: "PayPal Inter..",
//     amount: "$5.00",
//     method: "PayPal",
//     flag: "/paypal.jpg",
//     // icon: '/icons/paypal.png',
//     // time: 'a few seconds ago',
//   },
//   {
//     user: "Amazon..",
//     amount: "$10.00",
//     method: "Amazon",
//     flag: "/amazon.jpg",
//     // icon: '/icons/amazon.png',
//     // time: '1 minute ago',
//   },
//   {
//     user: "Paytm..",
//     amount: "$3.00",
//     method: "Paytm",
//     flag: "/gift-card.jpg",
//     // icon: '/icons/paytm.png',
//     // time: '3 minutes ago',
//   },
//   {
//     user: "Flipkart",
//     amount: "$3.00",
//     method: "Flipkart..",
//     flag: "/flipkart.jpg",
//     // icon: '/icons/paytm.png',
//     // time: '3 minutes ago',
//   },
//   {
//     user: "Lazada..",
//     amount: "$3.00",
//     method: "Paytm",
//     flag: "/lazada.webp",
//     // icon: '/icons/paytm.png',
//     // time: '3 minutes ago',
//   },
//   {
//     user: "Visa..",
//     amount: "$3.00",
//     method: "Paytm",
//     flag: "/visa.webp",
//     // icon: '/icons/paytm.png',
//     // time: '3 minutes ago',
//   },
// ];

const LiveCashouts = ({ children }) => {
  return (
    <section className="bg-white pt-20 border-t lg:block hidden ">
      <div className="w-full mx-auto px-4 flex max-w-[1400px]">
        <div className="w-40 flex justify-start items-center relative pl-6 before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:h-[8px] before:w-[8px] before:rounded-full before:bg-red-500">
          <h2 className="text-medium font-bold ">
            Live Cashouts
          </h2>
        </div>

        <Marquee gradient={false} speed={50} pauseOnHover={true}>
        { children }
          {/* {fakeCashouts.map((item, index) => (
            <div
              key={index}
              className="min-w-[200px] mx-[3px] px-2 py-1 flex justify-between  bg-gray-50 rounded-xl shadow-sm border border-gray-200"
            >
              <div className="flex items-center justify-center gap-3 ">
                <img
                  src={item.flag}
                  alt="flag"
                  className="w-8 h-6 rounded-md"
                />
                <span className="text-sm font-semibold text-gray-800">{item.user}</span>
              </div>
              <div className="flex items-center font-medium gap-2 text-sm text-black">
                
                <span>{item.amount}</span>
              </div>
              
            </div>
          ))} */}
        </Marquee>
      </div>
    </section>
  );
};

export default LiveCashouts;
