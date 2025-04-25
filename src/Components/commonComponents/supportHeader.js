// npm install lucide-react

import { Search } from "lucide-react";

export default function SupportHeader() {
  return (
    <section
      className=" text-[#293072] pb-14 pt-4 px-4 relative overflow-hidden bg-[linear-gradient(257.47deg,_#E9F8FF_0%,_#F3F1FD_100%)] bg-no-repeat bg-cover bg-top-right"
    >
      <div className="container max-w-[74rem] mx-auto">
        {/* Top left logo and Support */}
        <div className="flex items-center space-x-2 text-white">
          <img src="/images/QTSURVEY_LOGO_LIGHT.svg" className="w-[150px] h-[41.59px]" />
        </div>

        {/* Content */}
        <div className=" pt-[85px] pb-[15px] mx-auto text-center">
          

          <h1 className="text-2xl md:text-[56px] font-bold mb-[15px]">
            How Can We Help You?
          </h1>

          <div className="flex items-center bg-white rounded-full shadow-md overflow-hidden max-w-3xl mx-auto">
            <div className="px-5 text-gray-500">
              <Search className="w-5 h-5" />
            </div>
            <input
              type="text"
              placeholder="Type your question here..."
              className="flex-1 px-4 py-4 text-gray-800 focus:outline-none"
            />
            <button className="bg-[#f0edfb] cursor-pointer text-[#293072] border-s ps-10 border-[#b6a2ff] px-5 py-4 font-bold hover:bg-gray-200 transition">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
