import Link from "next/link";
import second from "../homeSection/SecondSection/second.module.css"

export default function SecondSectionCard({logoImg,tittle,subTittle}) {
  return (
    <>
      <div className={`container-fluid mx-auto flex flex-col items-center shadow-[2px_4px_10px_rgba(33,0,150,0.2)] ${second.second_section_card}`}>

        <img src={logoImg} name={logoImg} className="h-[125] w-[125]"/>

        <h5 className="font-bold">{tittle}</h5>
        <p>{subTittle}</p>

      </div>
    </>
  );
}
