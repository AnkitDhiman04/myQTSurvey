import Image from 'next/image';
import second from "../homeSection/SecondSection/second.module.css";

export default function SecondSectionCard({ logoImg, tittle, subTittle }) {
  return (
    <>
      <div
        className={`container-fluid w-[100%] md:w-auto mx-auto flex flex-col items-center hover:scale-105 duration-500 bg-[rgba(255,255,255,0.1)] backdrop-blur-md shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] pt-[45px] px-[20px] pb-[50px] ${second.second_section_card}`}
      >
        <Image src={logoImg} name={logoImg} alt={tittle}  width={125}
  height={125}  />

        <h5 className="font-bold">{tittle}</h5>
        <p>{subTittle}</p>
      </div>
    </>
  );
}
