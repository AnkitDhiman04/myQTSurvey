"use client";

import Link from "next/link";
import styles from "./styles.module.css";
import { FaTrophy } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { MdAssignment, MdShoppingCart } from "react-icons/md";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();
  const isActive1 = pathname === "/offers/complete_serveys";
  const isActive2 = pathname === "/rewards";

  return (
    <>
      <div
        className={` ${styles.main_header} px-[20px] md:px-[30px] xl:px-[70px]`}
      >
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
                <Link
                  href="/offers/complete_serveys"
                  className={styles.linkComp}
                >
                  <MdAssignment
                    className={`${
                      isActive1 ? "text-red-500" : "text-white"
                    } text-xl`}
                  />
                  <span
                    className={`${isActive1 ? " text-red-500" : "text-white"}`}
                  >
                    Surveys
                  </span>
                </Link>
              </div>
            </div>
            <div>
              <div>
                <Link href="/rewards" className={styles.linkComp}>
                  <MdShoppingCart
                    className={`${
                      isActive2 ? "text-red-500" : "text-white"
                    } text-xl`}
                  />
                  <span
                    className={`${isActive2 ? " text-red-500" : "text-white"}`}
                  >
                    Rewards
                  </span>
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
              <svg width="20" height="20" viewBox="0 0 36 36">
                <path
                  fill="currentColor"
                  d="M28 4H12a2 2 0 0 0-2 2h18v24H12v-9.8h-2V30a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2"
                  className="signinIcon_svg__clr-i-outline signinIcon_svg__clr-i-outline-path-1"
                ></path>
                <path
                  fill="currentColor"
                  d="M15.12 18.46a1 1 0 1 0 1.41 1.41l5.79-5.79-5.78-5.79a1 1 0 0 0-1.41 1.41L18.5 13H4a1 1 0 0 0-1 1 1 1 0 0 0 1 1h14.5Z"
                  className="signinIcon_svg__clr-i-outline signinIcon_svg__clr-i-outline-path-2"
                ></path>
                <path fill="none" d="M0 0h36v36H0z"></path>
              </svg>
              <span>Sign In</span>
            </Link>
            <Link href="/signup" className={styles.logOut}>
              <svg
                stroke="currentColor"
                fill="currentColor"
                strokeWidth="0"
                viewBox="0 0 16 16"
                height="1em"
                width="1em"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1 1-4 6-4 6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"></path>
              </svg>
              <span>Sign Up</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
