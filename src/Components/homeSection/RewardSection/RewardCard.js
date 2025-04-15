// components/RewardCard.js
import Image from 'next/image';
import third from "./RewardSection.module.css"
import Link from 'next/link';

export default function RewardCard({ img, name, range }) {
  return (
    <Link href="#" style={{borderColor:"rgb(234, 234, 234)",width:"100%"}} className="bg-white p-3 min-h-[200px] md:xl:min-h-[225px] xl:min-h-[265px] rounded-3xl shadow border hover:shadow-md transition duration-200 w-[230px]">
      <div className={`w-full h-[80px] md:h-[80px] xl:h-[145.59px] relative mb-4 ${third.cardImg}`}>
        <Image
          src={img}
          alt={name}
          fill
          sizes="(min-width: 1280px) 145.59px, 80px"
          className={third.cardImages}
        />
      </div>
      <div className={`${third.card_inner_content}`}>
        <div></div>

      <h3 className="font-medium text-sm">{name}</h3>
      <p className="text-xs text-gray-500">{range}</p>
      </div>
    </Link>
  );
}
