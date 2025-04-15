// npm install lucide-react

import { Search } from "lucide-react";

export default function SupportHeader() {
  return (
    <section
      className=" text-white pb-14 pt-4 px-4 relative overflow-hidden bg-[url(/images/gpv5-heading.jpg)] bg-no-repeat bg-cover bg-top-right"
    >
      <div className="container max-w-[74rem] mx-auto">
        {/* Top left logo and Support */}
        <div className="flex items-center space-x-2 text-white">
          <img src="/images/SupportLogo.svg" className="w-[150px] h-[41.59px]" />
          
        </div>

        {/* Content */}
        <div className=" pt-[85px] pb-[15px] mx-auto text-center">
          <img
            src="/images/bg-tilt-light.webp"
            className="absolute h-[250px] md:h-[500px] left-[210px] md:left-[940px] top-[10px] md:top-[-50px] z-[1] opacity-8"
            alt="Background"
          />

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
            <button className="bg-gray-100 text-gray-700 border-s ps-10 border-gray-600 px-5 py-3 font-bold hover:bg-gray-200 transition">
              Search
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
