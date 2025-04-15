import Link from "next/link";
import second from "./second.module.css"
import SecondSectionCard from "../../commonComponents/SecondSectionCard";

export default function Second() {
  return (
    <>
      <div className={` ${second.second_section}`}>
        <div className="w-full max-w-[1400px] mx-auto flex flex-col items-center">

        <h2 className="text-[32px] md:text-[40px]">How GrabPoints Works</h2>
        <p className="text-base md:text-xl px-10">Convert your time and opinions into cash and gift cards.</p>

        <div className={` ${second.second_section_cards}`}>
                <SecondSectionCard logoImg={"./images/Group1.svg"} tittle={"Sign Up"} subTittle={"Create an account and complete your profile to earn your first reward."}/>
                <SecondSectionCard logoImg={"./images/Group2.svg"} tittle={"Earn Points"} subTittle={"Participate in paid surveys and share your opinion through market research to earn points."}/>
                <SecondSectionCard logoImg={"./images/Group3.svg"} tittle={"Cash Out"} subTittle={"Choose from a wide selection of cash and gift cards from the Rewards shop."}/>
        </div>
        
        <Link href="#" className={`${second.second_section_btn} font-bold`}>Get Started</Link>
      </div>
      </div>
      
    </>
  );
}
