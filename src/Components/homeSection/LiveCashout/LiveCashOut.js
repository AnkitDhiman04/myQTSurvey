
import Marquee from "react-fast-marquee";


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
          
        </Marquee>
      </div>
    </section>
  );
};

export default LiveCashouts;
