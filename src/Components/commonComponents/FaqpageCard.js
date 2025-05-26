// components/Footer.jsx
import Image from "next/image";
import Link from "next/link";

export default function Card({ logoImg, tittle, subTittle,cardUrl }) {
  return (
    <Link href={`/${cardUrl}`}>
    <div
      style={{ borderColor: "#8888" }}
      className="px-5 py-2 border rounded-2xl w-[288px] min-h-[220] flex flex-col justify-center items-center"
    >
      
        <div className={`container-fluid mx-auto flex flex-col items-center`}>
          <Image src={logoImg} alt="faq-altName" name={logoImg} width={80} height={80} />

          <h5 className="text-2xl font-bold pt-5 pb-2">{tittle}</h5>
          <p className="text-center text-sm">{subTittle}</p>
        </div>
    </div>
      </Link>
  );
}
