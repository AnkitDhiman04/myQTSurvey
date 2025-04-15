'use client';


import Link from "next/link";
import styles from "./styles.module.css";
import { FaTrophy } from "react-icons/fa";
import { usePathname } from 'next/navigation';
import { MdAssignment,MdShoppingCart } from 'react-icons/md';
import Image from 'next/image';


export default function Header() {

  const pathname = usePathname();
  const isActive1 = pathname === "/offers/complete_serveys";
  const isActive2 = pathname === "/rewards";

  return (
    <>
      <div className={` ${styles.main_header} px-[20px] md:px-[30px] xl:px-[70px]`}>
        <div
          className={`container mx-auto flex items-center xl:gap-12 md:gap-2 gap-1`}
        >
          <Link href="/">
            <Image
              src="/images/logo.webp"
              alt="Logo"
              width={150}
              height={50}
              className={`md:w-[150px] xl:w-[164px] ${styles.immlogo}`}
            />
          </Link>
          <div className={styles.serv_rew}>
            <div>
              <div>
                <Link href="/offers/complete_serveys" className={styles.linkComp}>
                  <MdAssignment className={`${isActive1? 'text-red-500': 'text-white'} text-xl`} />
                  <span className={`${isActive1?' text-red-500': 'text-white'}`}>Surveys</span>
                </Link>
              </div>
            </div>
            <div>
              <div>
                <Link href="/rewards" className={styles.linkComp}>
                  <MdShoppingCart className={`${isActive2? 'text-red-500': 'text-white'} text-xl`} />
                  <span className={`${isActive2?' text-red-500': 'text-white'}`}>Rewards</span>
                </Link>
              </div>
            </div>
          </div>
          <div className={styles.log_sign}>
            <Link href="/leaderboard" className={styles.linkComp}>
              <span>Top 100</span>
              <FaTrophy className="text-yellow-500 text-xl" />
            </Link>
            <Link href="/login" className={styles.logIn}>
              <i className="fa-solid fa-arrow-right-to-bracket"></i>
              <span>Sign In</span>
            </Link>
            <Link href="/signup" className={styles.logOut}>
              <i className="fa-solid fa-user-plus"></i>
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
