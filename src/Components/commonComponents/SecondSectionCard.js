import Link from "next/link";
import second from "../homeSection/SecondSection/second.module.css"

export default function SecondSectionCard({logoImg,tittle,subTittle}) {
  return (
    <>
      <div className={`container-fluid mx-auto flex flex-col items-center  ${second.second_section_card}`}>

        <img src={logoImg} name={logoImg}/>

        <h5>{tittle}</h5>
        <p>{subTittle}</p>

      </div>
    </>
  );
}
